-- Seed data: default plan, super admin and a demo tenant.
-- Passwords are placeholders; create real hashes with: php server/tools/hash.php "yourpassword"
INSERT INTO plans (name, price_pkr, duration_days, active) VALUES ('Standard Monthly', 6000.00, 30, 1);

INSERT INTO tenants (business_name, owner_email, phone, tax_rate, status)
VALUES ('Demo Restaurant', 'owner@demo.pk', '0300-0000000', 16.00, 'active');

INSERT INTO subscriptions (tenant_id, plan_id, status, starts_at, ends_at)
VALUES (1, 1, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY));

-- All demo users use password: demo1234  (hash generated with password_hash)
INSERT INTO users (tenant_id, name, email, password_hash, role) VALUES
(NULL, 'Super Admin', 'admin@cloudrms.pk', '$2y$10$wH8Qe3m9o0kq5mF1Yh7pD.8Z6sQx1r0bVtqS9cM0kQ2u3Lw9H1HdG', 'super_admin'),
(1, 'Demo Owner', 'owner@demo.pk', '$2y$10$wH8Qe3m9o0kq5mF1Yh7pD.8Z6sQx1r0bVtqS9cM0kQ2u3Lw9H1HdG', 'owner'),
(1, 'Ali Waiter', 'waiter@demo.pk', '$2y$10$wH8Qe3m9o0kq5mF1Yh7pD.8Z6sQx1r0bVtqS9cM0kQ2u3Lw9H1HdG', 'waiter'),
(1, 'Chef Kitchen', 'kitchen@demo.pk', '$2y$10$wH8Qe3m9o0kq5mF1Yh7pD.8Z6sQx1r0bVtqS9cM0kQ2u3Lw9H1HdG', 'kitchen'),
(1, 'Sara Cashier', 'cashier@demo.pk', '$2y$10$wH8Qe3m9o0kq5mF1Yh7pD.8Z6sQx1r0bVtqS9cM0kQ2u3Lw9H1HdG', 'cashier');

INSERT INTO menu_items (tenant_id, name, category, price, available) VALUES
(1, 'Chicken Karahi', 'Mains', 1450.00, 1),
(1, 'Beef Biryani', 'Mains', 650.00, 1),
(1, 'Garlic Naan', 'Breads', 80.00, 1),
(1, 'Mint Lassi', 'Drinks', 220.00, 1),
(1, 'Gulab Jamun', 'Desserts', 180.00, 1);

INSERT INTO restaurant_tables (tenant_id, table_name, seats, status) VALUES
(1, 'T1', 2, 'free'), (1, 'T2', 4, 'free'), (1, 'T3', 6, 'free');