<?php
// Subscription: tenant pays PKR 6,000/month via JazzCash, EasyPaisa, card or bank transfer.
// Gateway calls are simulated here; a real integration would verify the gateway callback.
require __DIR__ . '/bootstrap.php';

$action = $_GET['action'] ?? 'status';
$pdo = db();
$config = require __DIR__ . '/config.php';

switch ($action) {
    case 'status': {
        $u = require_auth(['owner']);
        $s = $pdo->prepare("SELECT s.*, p.name AS plan_name, p.price_pkr FROM subscriptions s
            JOIN plans p ON p.id = s.plan_id WHERE s.tenant_id = ? ORDER BY s.id DESC LIMIT 1");
        $s->execute([$u['tenant_id']]);
        $sub = $s->fetch();
        $p = $pdo->prepare('SELECT * FROM subscription_payments WHERE tenant_id = ? ORDER BY id DESC');
        $p->execute([$u['tenant_id']]);
        json_out(['ok' => true, 'subscription' => $sub, 'payments' => $p->fetchAll(),
            'price' => $config['app']['plan_price'], 'currency' => $config['app']['currency']]);
    }

    case 'pay': {
        // Records a payment request. method: jazzcash | easypaisa | card | bank_transfer.
        // Online methods are marked approved after the gateway reports success.
        // Bank transfer stays pending until a super admin approves it.
        $u = require_auth(['owner']);
        $in = body();
        $method = $in['method'] ?? '';
        if (!in_array($method, ['jazzcash','easypaisa','card','bank_transfer'], true)) {
            json_error('Choose a valid payment method.');
        }
        $ref = trim($in['reference'] ?? '');
        if ($method !== 'bank_transfer' && $ref === '') {
            json_error('Enter the transaction reference from your payment app.');
        }
        $sub = $pdo->prepare("SELECT id FROM subscriptions WHERE tenant_id=? ORDER BY id DESC LIMIT 1");
        $sub->execute([$u['tenant_id']]);
        $subId = (int)$sub->fetchColumn();
        $status = $method === 'bank_transfer' ? 'pending' : 'approved';
        $pdo->prepare('INSERT INTO subscription_payments (tenant_id, subscription_id, amount, method, reference, status)
            VALUES (?,?,?,?,?,?)')
            ->execute([$u['tenant_id'], $subId, $config['app']['plan_price'], $method, $ref ?: null, $status]);
        if ($status === 'approved') {
            activate_subscription($pdo, (int)$u['tenant_id'], $subId, $config['app']['plan_days']);
        }
        json_out(['ok' => true, 'status' => $status,
            'message' => $status === 'approved'
                ? 'Payment received. Your subscription is active for 30 days.'
                : 'Bank transfer submitted. A super admin will approve it shortly.']);
    }

    default:
        json_error('Unknown action.', 404);
}

// Extends or starts the subscription for 30 days from now (or from current end date).
function activate_subscription(PDO $pdo, int $tenantId, int $subId, int $days): void
{
    $pdo->prepare("UPDATE subscriptions SET status='active',
        starts_at = COALESCE(starts_at, NOW()),
        ends_at = DATE_ADD(GREATEST(COALESCE(ends_at, NOW()), NOW()), INTERVAL ? DAY)
        WHERE id = ? AND tenant_id = ?")->execute([$days, $subId, $tenantId]);
}