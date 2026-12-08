<?php
// Orders: create (waiter/delivery), kitchen status flow, cashier billing, reports.
// Totals are computed on the SERVER from menu prices, so the client cannot cheat.
require __DIR__ . '/bootstrap.php';

$action = $_GET['action'] ?? 'list';
$pdo = db();

// Recalculate subtotal, tax and total from order_items. Tax = subtotal * tax_rate%.
function recalc_order(PDO $pdo, int $orderId, int $tid): void
{
    $sub = $pdo->prepare('SELECT COALESCE(SUM(line_total),0) FROM order_items WHERE order_id = ? AND tenant_id = ?');
    $sub->execute([$orderId, $tid]);
    $subtotal = round((float)$sub->fetchColumn(), 2);

    $rate = $pdo->prepare('SELECT tax_rate FROM tenants WHERE id = ?');
    $rate->execute([$tid]);
    $taxRate = (float)$rate->fetchColumn();

    $tax = round($subtotal * $taxRate / 100, 2);
    $total = round($subtotal + $tax, 2);
    $pdo->prepare('UPDATE orders SET subtotal=?, tax_rate=?, tax_amount=?, total=? WHERE id=? AND tenant_id=?')
        ->execute([$subtotal, $taxRate, $tax, $total, $orderId, $tid]);
}

function load_order(PDO $pdo, int $id, int $tid): ?array
{
    $o = $pdo->prepare('SELECT o.*, t.table_name FROM orders o
        LEFT JOIN restaurant_tables t ON t.id = o.table_id
        WHERE o.id = ? AND o.tenant_id = ?');
    $o->execute([$id, $tid]);
    $order = $o->fetch();
    if (!$order) return null;
    $i = $pdo->prepare('SELECT * FROM order_items WHERE order_id = ? AND tenant_id = ?');
    $i->execute([$id, $tid]);
    $order['items'] = $i->fetchAll();
    return $order;
}

switch ($action) {
    case 'list': {
        // Role based: kitchen sees active food, waiter sees own orders, cashier sees unpaid bills.
        $user = require_tenant_user(['owner', 'waiter', 'kitchen', 'cashier']);
        $tid = tenant_id($user);
        $statusFilter = $_GET['status'] ?? '';
        $q = trim($_GET['q'] ?? '');
        $sql = "SELECT o.*, t.table_name FROM orders o
                LEFT JOIN restaurant_tables t ON t.id = o.table_id
                WHERE o.tenant_id = ?";
        $params = [$tid];
        if ($user['role'] === 'kitchen') {
            $sql .= " AND o.status IN ('new','preparing','ready')";
        }
        if ($user['role'] === 'cashier') {
            $sql .= " AND o.status IN ('ready','served','billed')";
        }
        if ($statusFilter !== '') {
            $sql .= ' AND o.status = ?';
            $params[] = $statusFilter;
        }
        if ($q !== '') {
            $sql .= ' AND (o.customer_name LIKE ? OR o.customer_phone LIKE ? OR t.table_name LIKE ? OR o.id = ?)';
            array_push($params, "%$q%", "%$q%", "%$q%", (int)$q);
        }
        $sql .= ' ORDER BY o.created_at DESC LIMIT 200';
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();
        foreach ($rows as &$r) {
            $i = $pdo->prepare('SELECT item_name, quantity, line_total FROM order_items WHERE order_id = ?');
            $i->execute([$r['id']]);
            $r['items'] = $i->fetchAll();
        }
        json_out(['ok' => true, 'rows' => $rows]);
    }

    case 'create': {
        // Waiter places a dine-in order, or any staff places a delivery order.
        $user = require_tenant_user(['owner', 'waiter']);
        $tid = tenant_id($user);
        $in = body();
        $items = $in['items'] ?? [];
        if (!is_array($items) || !$items) json_error('Add at least one item.');
        $type = ($in['order_type'] ?? 'dine_in') === 'delivery' ? 'delivery' : 'dine_in';
        $tableId = $type === 'dine_in' ? (int)($in['table_id'] ?? 0) : null;
        if ($type === 'dine_in' && !$tableId) json_error('Select a table for dine-in.');
        if ($type === 'delivery' && trim($in['delivery_address'] ?? '') === '') {
            json_error('Delivery address is required.');
        }

        $pdo->beginTransaction();
        try {
            $pdo->prepare('INSERT INTO orders (tenant_id, order_type, table_id, customer_name, customer_phone,
                delivery_address, waiter_id, status) VALUES (?,?,?,?,?,?,?,?)')
                ->execute([$tid, $type, $tableId ?: null, trim($in['customer_name'] ?? ''),
                    trim($in['customer_phone'] ?? ''), trim($in['delivery_address'] ?? '') ?: null,
                    (int)$user['id'], 'new']);
            $orderId = (int)$pdo->lastInsertId();

            $menu = $pdo->prepare('SELECT id, name, price FROM menu_items WHERE id = ? AND tenant_id = ? AND available = 1');
            $ins = $pdo->prepare('INSERT INTO order_items (tenant_id, order_id, menu_item_id, item_name, unit_price, quantity, line_total)
                VALUES (?,?,?,?,?,?,?)');
            foreach ($items as $it) {
                $mid = (int)($it['menu_item_id'] ?? 0);
                $qty = max(1, (int)($it['quantity'] ?? 1));
                $menu->execute([$mid, $tid]);
                $m = $menu->fetch();
                if (!$m) throw new RuntimeException('An item is not available.');
                $line = round((float)$m['price'] * $qty, 2);
                $ins->execute([$tid, $orderId, $m['id'], $m['name'], $m['price'], $qty, $line]);
            }
            recalc_order($pdo, $orderId, $tid);
            if ($tableId) {
                $pdo->prepare("UPDATE restaurant_tables SET status='occupied' WHERE id=? AND tenant_id=?")
                    ->execute([$tableId, $tid]);
            }
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            json_error($e instanceof RuntimeException ? $e->getMessage() : 'Could not save order.', 400);
        }
        json_out(['ok' => true, 'order' => load_order($pdo, $orderId, $tid)]);
    }

    case 'status': {
        // Kitchen moves order: new -> preparing -> ready. Waiter: ready -> served.
        // Cashier: served -> billed -> paid (payment handled by 'pay').
        $user = require_tenant_user(['owner', 'waiter', 'kitchen', 'cashier']);
        $tid = tenant_id($user);
        $in = body();
        $id = (int)($in['id'] ?? 0);
        $to = $in['status'] ?? '';
        $allowed = [
            'kitchen' => ['new' => 'preparing', 'preparing' => 'ready'],
            'waiter'  => ['ready' => 'served'],
            'cashier' => ['served' => 'billed'],
        ];
        $order = load_order($pdo, $id, $tid);
        if (!$order) json_error('Order not found.', 404);
        $role = $user['role'] === 'owner' ? null : $user['role'];
        if ($role === null) {
            // Owner can set any non-paid status (manual correction).
            $ok = in_array($to, ['new','preparing','ready','served','billed','cancelled'], true);
        } else {
            $ok = isset($allowed[$role][$order['status']]) && $allowed[$role][$order['status']] === $to;
            if ($to === 'cancelled' && in_array($role, ['waiter','cashier'], true) && $order['status'] !== 'paid') {
                $ok = true;
            }
        }
        if (!$ok) json_error('This status change is not allowed.', 403);
        $pdo->prepare('UPDATE orders SET status=? WHERE id=? AND tenant_id=?')->execute([$to, $id, $tid]);
        json_out(['ok' => true]);
    }

    case 'edit': {
        // Edit an unpaid order's items (waiter/owner) before kitchen finishes.
        $user = require_tenant_user(['owner', 'waiter']);
        $tid = tenant_id($user);
        $in = body();
        $id = (int)($in['id'] ?? 0);
        $order = load_order($pdo, $id, $tid);
        if (!$order) json_error('Order not found.', 404);
        if (in_array($order['status'], ['paid','cancelled','billed'], true)) {
            json_error('This order can no longer be changed.');
        }
        $pdo->beginTransaction();
        try {
            $pdo->prepare('DELETE FROM order_items WHERE order_id=? AND tenant_id=?')->execute([$id, $tid]);
            $menu = $pdo->prepare('SELECT id, name, price FROM menu_items WHERE id=? AND tenant_id=? AND available=1');
            $ins = $pdo->prepare('INSERT INTO order_items (tenant_id, order_id, menu_item_id, item_name, unit_price, quantity, line_total)
                VALUES (?,?,?,?,?,?,?)');
            foreach (($in['items'] ?? []) as $it) {
                $menu->execute([(int)$it['menu_item_id'], $tid]);
                $m = $menu->fetch();
                if (!$m) throw new RuntimeException('An item is not available.');
                $qty = max(1, (int)$it['quantity']);
                $ins->execute([$tid, $id, $m['id'], $m['name'], $m['price'], $qty, round($m['price'] * $qty, 2)]);
            }
            recalc_order($pdo, $id, $tid);
            // Re-send to kitchen so the change is seen.
            $pdo->prepare("UPDATE orders SET status='new' WHERE id=? AND tenant_id=?")->execute([$id, $tid]);
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            json_error($e instanceof RuntimeException ? $e->getMessage() : 'Could not update order.');
        }
        json_out(['ok' => true, 'order' => load_order($pdo, $id, $tid)]);
    }

    case 'pay': {
        // Cashier takes payment. Order becomes paid and its table is freed.
        $user = require_tenant_user(['owner', 'cashier']);
        $tid = tenant_id($user);
        $in = body();
        $id = (int)($in['id'] ?? 0);
        $method = in_array($in['method'] ?? 'cash', ['cash','card','mobile'], true) ? $in['method'] : 'cash';
        $order = load_order($pdo, $id, $tid);
        if (!$order) json_error('Order not found.', 404);
        if ($order['status'] === 'paid') json_error('Already paid.');
        if ($order['status'] === 'cancelled') json_error('Cancelled orders cannot be paid.');
        $pdo->beginTransaction();
        try {
            $pdo->prepare('INSERT INTO payments (tenant_id, order_id, amount, method) VALUES (?,?,?,?)')
                ->execute([$tid, $id, $order['total'], $method]);
            $pdo->prepare("UPDATE orders SET status='paid' WHERE id=? AND tenant_id=?")->execute([$id, $tid]);
            if ($order['table_id']) {
                $pdo->prepare("UPDATE restaurant_tables SET status='free' WHERE id=? AND tenant_id=?")
                    ->execute([$order['table_id'], $tid]);
            }
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            json_error('Payment failed.', 500);
        }
        json_out(['ok' => true, 'order' => load_order($pdo, $id, $tid)]);
    }

    case 'dashboard': {
        // Totals for today plus a list for the owner's report.
        $user = require_tenant_user(['owner', 'cashier', 'waiter']);
        $tid = tenant_id($user);
        $s = $pdo->prepare("SELECT
              COUNT(*) AS orders_today,
              COALESCE(SUM(CASE WHEN status='paid' THEN total END),0) AS revenue,
              COALESCE(SUM(CASE WHEN status='paid' THEN tax_amount END),0) AS tax_collected,
              SUM(CASE WHEN status NOT IN ('paid','cancelled') THEN 1 ELSE 0 END) AS open_orders,
              SUM(CASE WHEN order_type='delivery' THEN 1 ELSE 0 END) AS delivery_orders
            FROM orders WHERE tenant_id=? AND DATE(created_at)=CURDATE()");
        $s->execute([$tid]);
        $totals = $s->fetch();
        $top = $pdo->prepare("SELECT oi.item_name, SUM(oi.quantity) AS qty, SUM(oi.line_total) AS sales
            FROM order_items oi JOIN orders o ON o.id = oi.order_id
            WHERE o.tenant_id=? AND o.status='paid' AND DATE(o.created_at)=CURDATE()
            GROUP BY oi.item_name ORDER BY qty DESC LIMIT 5");
        $top->execute([$tid]);
        json_out(['ok' => true, 'totals' => $totals, 'top_items' => $top->fetchAll()]);
    }

    case 'report': {
        // Date range report for printing (owner only).
        $user = require_tenant_user(['owner']);
        $tid = tenant_id($user);
        $from = $_GET['from'] ?? date('Y-m-d');
        $to = $_GET['to'] ?? date('Y-m-d');
        $stmt = $pdo->prepare("SELECT o.id, o.created_at, o.order_type, o.status, o.subtotal, o.tax_amount, o.total,
              t.table_name FROM orders o LEFT JOIN restaurant_tables t ON t.id=o.table_id
              WHERE o.tenant_id=? AND DATE(o.created_at) BETWEEN ? AND ? ORDER BY o.created_at");
        $stmt->execute([$tid, $from, $to]);
        $rows = $stmt->fetchAll();
        $sum = ['subtotal' => 0, 'tax' => 0, 'total' => 0];
        foreach ($rows as $r) {
            if ($r['status'] === 'paid') {
                $sum['subtotal'] += $r['subtotal'];
                $sum['tax'] += $r['tax_amount'];
                $sum['total'] += $r['total'];
            }
        }
        json_out(['ok' => true, 'rows' => $rows, 'summary' => array_map(fn($v) => round($v, 2), $sum)]);
    }

    default:
        json_error('Unknown action.', 404);
}