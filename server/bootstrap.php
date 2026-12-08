<?php
// Shared bootstrap: DB connection, JSON helpers, session auth, tenant guard.
declare(strict_types=1);

session_start([
    'cookie_httponly' => true,
    'cookie_samesite' => 'Lax',
]);
header('Content-Type: application/json; charset=utf-8');

// Local-dev CORS so a front-end on another port can call the API.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$config = require __DIR__ . '/config.php';

function db(): PDO
{
    static $pdo = null;
    global $config;
    if ($pdo === null) {
        $c = $config['db'];
        $dsn = "mysql:host={$c['host']};dbname={$c['name']};charset={$c['charset']}";
        $pdo = new PDO($dsn, $c['user'], $c['pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    }
    return $pdo;
}

function json_out($data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function json_error(string $msg, int $code = 400): void
{
    json_out(['ok' => false, 'error' => $msg], $code);
}

function body(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '[]', true);
    return is_array($data) ? $data : [];
}

function current_user(): ?array
{
    if (empty($_SESSION['user_id'])) {
        return null;
    }
    $stmt = db()->prepare('SELECT id, tenant_id, name, email, role, active FROM users WHERE id = ?');
    $stmt->execute([$_SESSION['user_id']]);
    $u = $stmt->fetch();
    return ($u && (int)$u['active'] === 1) ? $u : null;
}

// Requires a logged-in user. Optionally restricts to roles.
function require_auth(array $roles = []): array
{
    $u = current_user();
    if (!$u) {
        json_error('Please log in.', 401);
    }
    if ($roles && !in_array($u['role'], $roles, true)) {
        json_error('You are not allowed to do this.', 403);
    }
    return $u;
}

// Tenant users must have an active, paid subscription. Super admin is exempt.
function require_tenant_user(array $roles = []): array
{
    $u = require_auth($roles);
    if ($u['role'] === 'super_admin') {
        json_error('Super admin uses the admin API.', 403);
    }
    $stmt = db()->prepare(
        "SELECT status, ends_at FROM subscriptions
         WHERE tenant_id = ? AND status = 'active' AND ends_at > NOW()
         ORDER BY ends_at DESC LIMIT 1"
    );
    $stmt->execute([$u['tenant_id']]);
    if (!$stmt->fetch()) {
        json_error('Your subscription is unpaid or expired. Please renew to continue.', 402);
    }
    return $u;
}

function tenant_id(array $u): int
{
    return (int)$u['tenant_id'];
}