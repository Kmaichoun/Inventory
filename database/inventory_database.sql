-- AURUM / STOCK - Mainboard Inventory
-- MySQL database export for coursework submission
-- Contains only application tables and sample product data.
-- No real user accounts, passwords, or cloud credentials are included.

SET NAMES utf8mb4;
SET time_zone = '+07:00';
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `user_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL COMMENT 'Store a bcrypt hash only',
  `email` VARCHAR(150) DEFAULT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'user',
  `status` VARCHAR(50) NOT NULL DEFAULT 'Active',
  `lastUpdate` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_username` (`username`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` VARCHAR(32) NOT NULL,
  `name` VARCHAR(180) NOT NULL,
  `category` VARCHAR(80) NOT NULL,
  `sku` VARCHAR(80) NOT NULL,
  `price` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `stock` INT UNSIGNED NOT NULL DEFAULT 0,
  `stock_text` VARCHAR(80) NOT NULL,
  `location_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `location_text` VARCHAR(80) NOT NULL,
  `badge_status` VARCHAR(40) NOT NULL DEFAULT 'Active',
  `image_url` VARCHAR(500) DEFAULT NULL,
  `lastUpdate` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_sku` (`sku`),
  KEY `idx_products_name` (`name`),
  KEY `idx_products_category` (`category`),
  KEY `idx_products_last_update` (`lastUpdate`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products`
  (`id`, `name`, `category`, `sku`, `price`, `stock`, `stock_text`,
   `location_count`, `location_text`, `badge_status`, `image_url`)
VALUES
  ('p-101', 'ASUS ROG Strix B650E-F Gaming WiFi', 'AMD B650E', 'AS-B650EF', 9990.00, 12, '12 in stock', 3, '3 stores', 'Active', 'https://raw.githubusercontent.com/Kmaichoun/Inventory/main/assets/images/products/asus-rog-strix-b650e-f.png'),
  ('p-102', 'MSI MAG B650 Tomahawk WiFi', 'AMD B650', 'MS-B650-TH', 7490.00, 8, '8 in stock', 4, '4 stores', 'Active', 'https://raw.githubusercontent.com/Kmaichoun/Inventory/main/assets/images/products/msi-mag-b650-tomahawk.png'),
  ('p-103', 'MSI MAG B650M Mortar WiFi', 'AMD B650', 'MS-B650M-MT', 6990.00, 16, '16 in stock', 3, '3 stores', 'Active', 'https://raw.githubusercontent.com/Kmaichoun/Inventory/main/assets/images/products/msi-mag-b650m-mortar.png'),
  ('p-104', 'ASRock B650M Pro RS WiFi', 'AMD B650', 'AR-B650M-RS', 5390.00, 5, '5 in stock', 1, '1 store', 'Low in stock', 'https://raw.githubusercontent.com/Kmaichoun/Inventory/main/assets/images/products/asrock-b650m-pro-rs.png');

SET FOREIGN_KEY_CHECKS = 1;

