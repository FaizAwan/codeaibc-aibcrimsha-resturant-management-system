<?php
// Auth endpoints: login, logout, me, signup (tenant + owner), contact form.
require __DIR__ . '/bootstrap.php';

$action = $_GET['action'] ?? '';

switch ($action) {
    case 'login': {
        $in = body();
        $email = strtolower(trim($in['email'] ?? ''));
        $pass = (string)($in['password'] ?? '');
        $stmt = db()->prepare('SELECT * FROM users WHERE email = ?');
        $stmt->execute([$email]);
        $u = $stmt->fetch();
        if (!$u || !password_verify($pass, $u['password_hash'])) {
            json_error('Wrong email or password.', 401);
        }
        if ((int)$u['active'] !== 1) {
            json_error('This account is disabled.', 403);
        }
        session_regenerate_id(true);
        $_SESSION['user_id'] = (int)$u['id'];
        json_out(['ok' => true, 'user' => [
            'id' => (int)$u['id'], 'name' => $u['name'], 'role' => $u['role'],
            'tenant_id' => $u['tenant_id'] ? (int)$u['tenant_id'] : null,
        ]]);
    }

    case 'logout': {
        $_SESSION = [];
        session_destroy();
        json_out(['ok' => true]);
    }

    case 'me': {
        $u = current_user();
        json_out(['ok' => true, 'user' => $u]);
    }

    case 'signup': {
        // Creates a tenant (business), its owner user and a PENDING subscription.
        $in = body();
        $business = trim($in['business_name'] ?? '');
        $email = strtolower(trim($in['email'] ?? ''));
        $pass = (string)($in['password'] ?? '');
        $name = trim($in['owner_name'] ?? '');
        if ($business === '' || $name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            json_error('Please fill in all fields with a valid email.');
        }
        if (strlen($pass) < 8) {
            json_error('Password must be at least 8 characters.');
        }
        $pdo = db();
        $exists = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $exists->execute([$email]);
        if ($exists->fetch()) {
            json_error('This email is already registered.', 409);
        }
        $pdo->beginTransaction();
        try {
            $pdo->prepare('INSERT INTO tenants (business_name, owner_email, phone) VALUES (?,?,?)')
                ->execute([$business, $email, trim($in['phone'] ?? '')]);
            $tid = (int)$pdo->lastInsertId();
            $pdo->prepare('INSERT INTO users (tenant_id, name, email, password_hash, role) VALUES (?,?,?,?,?)')
                ->execute([$tid, $name, $email, password_hash($pass, PASSWORD_DEFAULT), 'owner']);
            $plan = (int)$pdo->query('SELECT id FROM plans WHERE active = 1 ORDER BY id LIMIT 1')->fetchColumn();
            $pdo->prepare("INSERT INTO subscriptions (tenant_id, plan_id, status) VALUES (?,?,'pending')")
                ->execute([$tid, $plan]);
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            json_error('Could not create account. Please try again.', 500);
        }
        json_out(['ok' => true, 'message' => 'Account created. Pay PKR 6,000 to activate.', 'tenant_id' => $tid]);
    }

    case 'contact': {
        $in = body();
        $name = trim($in['name'] ?? '');
        $email = trim($in['email'] ?? '');
        $msg = trim($in['message'] ?? '');
        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $msg === '') {
            json_error('Please fill in name, a valid email and a message.');
        }
        db()->prepare('INSERT INTO contact_messages (name, email, message) VALUES (?,?,?)')
            ->execute([$name, $email, $msg]);
        json_out(['ok' => true, 'message' => 'Thanks! We will reply soon.']);
    }

    default:
        json_error('Unknown action.', 404);
}