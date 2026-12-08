<?php
// Central configuration. Copy values into a .env-style setup for production.
// Never commit real passwords.
declare(strict_types=1);

return [
    'db' => [
        'host'    => getenv('DB_HOST') ?: '127.0.0.1',
        'name'    => getenv('DB_NAME') ?: 'restaurant_saas',
        'user'    => getenv('DB_USER') ?: 'root',
        'pass'    => getenv('DB_PASS') ?: '',
        'charset' => 'utf8mb4',
    ],
    'app' => [
        'name'          => 'CloudRMS',
        'plan_price'    => 6000.00,
        'plan_days'     => 30,
        'currency'      => 'PKR',
    ],
];