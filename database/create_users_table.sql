-- Create the login table in an existing Inventory database.
-- This migration does not remove or modify the products table.
-- Password values must contain bcrypt hashes, never plain-text passwords.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `users` (
  `user_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL COMMENT 'bcrypt hash only',
  `email` VARCHAR(150) DEFAULT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'user',
  `status` VARCHAR(50) NOT NULL DEFAULT 'Active',
  `lastUpdate` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_username` (`username`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
