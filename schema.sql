-- phpMyAdmin SQL Dump
-- Database: `trinity_hardware_db`

CREATE DATABASE IF NOT EXISTS `trinity_hardware_db`;
USE `trinity_hardware_db`;

-- --------------------------------------------------------

-- Table structure for table `users`
CREATE TABLE IF NOT EXISTS `users` (
  `id` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','staff') NOT NULL,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin and staff
INSERT IGNORE INTO `users` (`id`, `username`, `password`, `role`, `name`) VALUES
('u1', 'admin', 'password123', 'admin', 'Admin User'),
('u2', 'staff1', 'password123', 'staff', 'John Doe');

-- --------------------------------------------------------

-- Table structure for table `inventory`
CREATE TABLE IF NOT EXISTS `inventory` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `category` varchar(50) NOT NULL,
  `sku` varchar(50) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `reorderLevel` int(11) NOT NULL DEFAULT 5,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sku` (`sku`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert initial inventory
INSERT IGNORE INTO `inventory` (`id`, `name`, `category`, `sku`, `stock`, `price`, `reorderLevel`) VALUES
('i1', 'Laptop Pro', 'Electronics', 'LAP-001', 45, 1200.00, 10),
('i2', 'Wireless Mouse', 'Accessories', 'MOU-002', 120, 25.00, 20),
('i3', 'Office Chair', 'Furniture', 'CHR-003', 15, 150.00, 5);

-- --------------------------------------------------------

-- Table structure for table `suppliers`
CREATE TABLE IF NOT EXISTS `suppliers` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default suppliers
INSERT IGNORE INTO `suppliers` (`id`, `name`, `contactPerson`, `email`, `phone`, `address`) VALUES
('s1', 'TechSource Solutions', 'Jane Smith', 'jane@techsource.com', '555-0101', '123 Tech Blvd, Silicon Valley, CA'),
('s2', 'Office Furnishings Inc', 'Mike Johnson', 'mike@officefurnishings.com', '555-0202', '456 Business Pkwy, Chicago, IL');

-- --------------------------------------------------------

-- Table structure for table `customers`
CREATE TABLE IF NOT EXISTS `customers` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `contactNumber` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default customers
INSERT IGNORE INTO `customers` (`id`, `name`, `contactNumber`, `email`, `address`) VALUES
('c1', 'Acme Corp', '555-1234', 'contact@acmecorp.com', '123 Main St, Anytown'),
('c2', 'Globex Corporation', '555-5678', 'info@globex.com', '456 Business Rd, Springfield');

-- --------------------------------------------------------

-- Table structure for table `purchases`
CREATE TABLE IF NOT EXISTS `purchases` (
  `id` varchar(50) NOT NULL,
  `supplierId` varchar(50) NOT NULL,
  `totalAmount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `date` datetime NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`supplierId`) REFERENCES `suppliers`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for table `purchase_items`
CREATE TABLE IF NOT EXISTS `purchase_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `purchaseId` varchar(50) NOT NULL,
  `inventoryId` varchar(50) NOT NULL,
  `quantity` int(11) NOT NULL,
  `unitCost` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`purchaseId`) REFERENCES `purchases`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`inventoryId`) REFERENCES `inventory`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

-- Table structure for table `sales`
CREATE TABLE IF NOT EXISTS `sales` (
  `id` varchar(50) NOT NULL,
  `customerId` varchar(50) DEFAULT NULL,
  `totalAmount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `date` datetime NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for table `sale_items`
CREATE TABLE IF NOT EXISTS `sale_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `saleId` varchar(50) NOT NULL,
  `inventoryId` varchar(50) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`saleId`) REFERENCES `sales`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`inventoryId`) REFERENCES `inventory`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
