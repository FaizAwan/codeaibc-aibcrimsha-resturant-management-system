<?php
// Super admin API: manage tenants, plans, payments and contact messages.
require __DIR__ . '/bootstrap.php';

$action = $_GET['action'] ?? 'overview';
$pdo = db();
require_auth(['super_admin']);

switch ($action) {
    case 'overview': {
        $stats = $pdo->query("SELECT
            (SELECT COUNT(*) FROM tenants) AS tenants,
            (SELECT COUNT(*) FROM subscriptions WHERE status='active' AND ends_at > NOW()) AS active_subs,
            (SELECT COUNT(*) FROM subscription_payments WHERE status='pending') AS pending_payments,
            (SELECT COALESCE(SUM(amount),0) FROM subscription_payments WHERE status='approved') AS revenue")->fetch();
        json_out(['ok' => true, 'stats' => $stats]);
    }

    case 'tenants': {
        $rows = $pdo->query("SELECT t.id, t.business_name, t.owner_email, t.status, t.created_at,
            (SELECT status FROM subscriptions s WHERE s.tenant_id=t.id ORDER BY id DESC LIMIT 1) AS sub_status,
            (SELECT ends_at FROM subscriptions s WHERE s.tenant_id=t.id ORDER BY id DESC LIMIT 1) AS ends_at
            FROM tenants t ORDER BY t.id DESC")->fetchAll();
        json_out(['ok' => true, 'rows' => $rows]);
    }

    case 'tenant_status': {
        // Suspend or activate a tenant business.
        $in = body();
        $status = ($in['status'] ?? '') === 'suspended' ? 'suspended' : 'active';
        $pdo->prepare('UPDATE tenants SET status=? WHERE id=?')->execute([$status, (int)($in['id'] ?? 0)]);
        json_out(['ok' => true]);
    }

    case 'payments': {
        $rows = $pdo->query("SELECT p.*, t.business_name FROM subscription_payments p
            JOIN tenants t ON t.id=p.tenant_id ORDER BY p.id DESC")->fetchAll();
        json_out(['ok' => true, 'rows' => $rows]);
    }

    case 'approve_payment': {
        // Approve a bank transfer and activate the tenant's subscription.
        $in = body();
        $id = (int)($in['id'] ?? 0);
        $p = $pdo->prepare("SELECT * FROM subscription_payments WHERE id=? AND status='pending'");
        $p->execute([$id]);
        $pay = $p->fetch();
        if (!$pay) json_error('Payment not found or already processed.', 404);
        $pdo->prepare("UPDATE subscription_payments SET status='approved' WHERE id=?")->execute([$id]);
        $pdo->prepare("UPDATE subscriptions SET status='active',
            starts_at = COALESCE(starts_at, NOW()),
            ends_at = DATE_ADD(GREATEST(COALESCE(ends_at, NOW()), NOW()), INTERVAL 30 DAY)
            WHERE id=?")->execute([$pay['subscription_id']]);
        json_out(['ok' => true]);
    }

    case 'reject_payment': {
        $in = body();
        $pdo->prepare("UPDATE subscription_payments SET status='rejected' WHERE id=? AND status='pending'")
            ->execute([(int)($in['id'] ?? 0)]);
        json_out(['ok' => true]);
    }

    case 'plans': {
        $rows = $pdo->query('SELECT * FROM plans ORDER BY id')->fetchAll();
        json_out(['ok' => true, 'rows' => $rows]);
    }

    case 'plan_save': {
        $in = body();
        $name = trim($in['name'] ?? '');
        $price = (float)($in['price_pkr'] ?? 0);
        $days = (int)($in['duration_days'] ?? 30);
        if ($name === '' || $price <= 0 || $days <= 0) json_error('Enter name, price and days.');
        if (!empty($in['id'])) {
            $pdo->prepare('UPDATE plans SET name=?, price_pkr=?, duration_days=?, active=? WHERE id=?')
                ->execute([$name, $price, $days, (int)($in['active'] ?? 1), (int)$in['id']]);
        } else {
            $pdo->prepare('INSERT INTO plans (name, price_pkr, duration_days, active) VALUES (?,?,?,1)')
                ->execute([$name, $price, $days]);
        }
        json_out(['ok' => true]);
    }

    case 'contacts': {
        $rows = $pdo->query('SELECT * FROM contact_messages ORDER BY id DESC')->fetchAll();
        json_out(['ok' => true, 'rows' => $rows]);
    }

    default:
        json_error('Unknown action.', 404);
}