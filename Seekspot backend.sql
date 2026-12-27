CREATE DATABASE IF NOT EXISTS `findit` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `findit`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `claims`;
DROP TABLE IF EXISTS `items`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `students`;
DROP TABLE IF EXISTS `admin`;

CREATE TABLE `admin` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `admin` (`admin_id`, `name`, `email`, `password`, `created_at`) VALUES
(1, 'FindIt Admin', 'admin@findit.com', 'admin123', '2026-11-17 16:38:45');

CREATE TABLE `categories` (
  `category_id` int NOT NULL AUTO_INCREMENT,
  `category_name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name` (`category_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `categories` (`category_id`, `category_name`, `description`) VALUES
(1, 'ID Cards', 'College identity cards'),
(2, 'Books', 'Textbooks and notebooks'),
(3, 'Electronics', 'Mobile phones and gadgets'),
(4, 'Bags', 'College bags and backpacks'),
(5, 'Keys', 'Keys and keychains'),
(6, 'Others', 'Other lost and found items');

CREATE TABLE `students` (
  `student_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `roll_number` varchar(20) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `roll_number` (`roll_number`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `students` (`student_id`, `name`, `roll_number`, `email`, `phone`, `password`, `created_at`) VALUES
(1, 'Rahul', '101', 'rahul@gmail.com', '9999999999', 'rahul123', '2026-11-17 16:37:41'),
(2, 'Priya', '102', 'priya@gmail.com', '9876543211', 'priya123', '2026-11-17 16:37:41'),
(3, 'Arjun', '103', 'arjun@gmail.com', '9876543212', 'arjun123', '2026-11-17 16:37:41');

CREATE TABLE `items` (
  `item_id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `category_id` int NOT NULL,
  `item_name` varchar(100) NOT NULL,
  `description` text,
  `item_type` varchar(10) NOT NULL,
  `location` varchar(100) DEFAULT NULL,
  `item_date` date DEFAULT NULL,
  `status` varchar(20) DEFAULT 'Pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`item_id`),
  KEY `student_id` (`student_id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `items_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`),
  CONSTRAINT `items_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `items` (`item_id`, `student_id`, `category_id`, `item_name`, `description`, `item_type`, `location`, `item_date`, `status`, `created_at`) VALUES
(1, 1, 1, 'College ID Card', 'Blue college ID card', 'Lost', 'Library', '2026-11-15', 'Pending', '2026-11-17 16:40:01'),
(2, 2, 3, 'Mobile Phone', 'Black Android phone', 'Found', 'Canteen', '2026-11-16', 'Pending', '2026-11-17 16:40:01'),
(3, 3, 2, 'Java Textbook', 'Java programming book', 'Lost', 'Classroom', '2026-11-17', 'Pending', '2026-11-17 16:40:01');

CREATE TABLE `claims` (
  `claim_id` int NOT NULL AUTO_INCREMENT,
  `item_id` int NOT NULL,
  `student_id` int NOT NULL,
  `claim_description` text,
  `claim_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `claim_status` varchar(20) DEFAULT 'Pending',
  PRIMARY KEY (`claim_id`),
  KEY `item_id` (`item_id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `claims_ibfk_1` FOREIGN KEY (`item_id`) REFERENCES `items` (`item_id`),
  CONSTRAINT `claims_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `claims` (`claim_id`, `item_id`, `student_id`, `claim_description`, `claim_date`, `claim_status`) VALUES
(1, 2, 1, 'I lost my black mobile phone. It belongs to me.', '2026-11-17 16:41:16', 'Pending');

SET FOREIGN_KEY_CHECKS = 1;