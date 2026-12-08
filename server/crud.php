<?php
// Generic tenant-scoped CRUD for menu items and restaurant tables.
// Every query includes tenant_id from the logged-in user (never from the client).
require __DIR__ . '/bootstrap.php';

$resource = $_GET['resource'] ?? '';
$action   = $_GET['action'] ?? 'list';

// Whitelist: which table, which columns can be written, which roles may use it.
$map = [
    'menu' => [
        'table'  => 'menu_items',
        'fields' => ['name', 'category', 'price', 'available'],
        'search' => ['name', 'category'],
        'roles'  => ['owner', 'waiter'],
        'order'  => 'category, name',
    ],
    'tables' => [
        'table'  => 'restaurant_tables',
        'fields' => ['table_name', 'seats', 'status'],
        'search' => ['table_name'],
        'roles'  => ['owner', 'waiter'],
        'order'  => 'table_name',
    ],
];

if (!isset($map[$resource])) {
    json_error('Unknown resource.', 404);
}
$cfg = $map[$resource];
$user = require_tenant_user($cfg['roles']);
$tid = tenant_id($user);
$pdo = db();

// Keep only whitelisted fields from the request body.
function pick(array $in, array $fields): array
{
    $out = [];
    foreach ($fields as $f) {
        if (array_key_exists($f, $in)) {
            $out[$f] = $in[$f];
        }
    }
    return $out;
}

switch ($action) {
    case 'list': {
        $q = trim($_GET['q'] ?? '');
        $sql = "SELECT * FROM {$cfg['table']} WHERE tenant_id = ?";
        $params = [$tid];
        if ($q !== '') {
            $likes = array_map(fn($c) => "$c LIKE ?", $cfg['search']);
            $sql .= ' AND (' . implode(' OR ', $likes) . ')';
            foreach ($cfg['search'] as $_) {
                $params[] = "%$q%";
            }
        }
        $sql .= " ORDER BY {$cfg['order']}";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        json_out(['ok' => true, 'rows' => $stmt->fetchAll()]);
    }

    case 'create': {
        $data = pick(body(), $cfg['fields']);
        if (!$data) json_error('Nothing to save.');
        $cols = array_keys($data);
        $sql = sprintf('INSERT INTO %s (tenant_id, %s) VALUES (?, %s)',
            $cfg['table'], implode(',', $cols), implode(',', array_fill(0, count($cols), '?')));
        $pdo->prepare($sql)->execute(array_merge([$tid], array_values($data)));
        json_out(['ok' => true, 'id' => (int)$pdo->lastInsertId()]);
    }

    case 'update': {
        $id = (int)($_GET['id'] ?? 0);
        $data = pick(body(), $cfg['fields']);
        if (!$id || !$data) json_error('Missing id or data.');
        $set = implode(', ', array_map(fn($c) => "$c = ?", array_keys($data)));
        $sql = "UPDATE {$cfg['table']} SET $set WHERE id = ? AND tenant_id = ?";
        $pdo->prepare($sql)->execute(array_merge(array_values($data), [$id, $tid]));
        json_out(['ok' => true]);
    }

    case 'delete': {
        $id = (int)($_GET['id'] ?? 0);
        if (!$id) json_error('Missing id.');
        $pdo->prepare("DELETE FROM {$cfg['table']} WHERE id = ? AND tenant_id = ?")->execute([$id, $tid]);
        json_out(['ok' => true]);
    }

    default:
        json_error('Unknown action.', 404);
}