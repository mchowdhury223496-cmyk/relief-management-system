-- SQL seed for relief_system database
DROP DATABASE IF EXISTS relief_system;
CREATE DATABASE relief_system;
USE relief_system;

-- users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','volunteer','supervisor','admin') DEFAULT 'user',
  status ENUM('active','inactive') DEFAULT 'active',
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- events table
CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  date DATETIME,
  image VARCHAR(255)
);

-- donations table
CREATE TABLE donations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  event_id INT,
  type VARCHAR(100),
  amount DECIMAL(10,2) DEFAULT 0,
  anonymous TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL
);

-- tasks table
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  volunteer_id INT,
  event_id INT,
  description TEXT,
  status ENUM('pending','in-progress','completed','cancelled') DEFAULT 'pending',
  priority ENUM('low','medium','high') DEFAULT 'medium',
  due_date DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (volunteer_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL
);

-- allocations table (simple mapping of donated item to volunteer/event)
CREATE TABLE allocations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  donation_id INT NOT NULL,
  volunteer_id INT,
  event_id INT,
  allocated_by INT,
  allocated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (donation_id) REFERENCES donations(id) ON DELETE CASCADE,
  FOREIGN KEY (volunteer_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL,
  FOREIGN KEY (allocated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- notifications table
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  message TEXT NOT NULL,
  read_status TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- feedback table
CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  subject VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- certificates table
CREATE TABLE certificates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  volunteer_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  issue_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  expiry_date DATETIME,
  certificate_number VARCHAR(100) UNIQUE,
  pdf_path VARCHAR(255),
  status ENUM('issued','revoked') DEFAULT 'issued',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (volunteer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- volunteer_hours table (tracks volunteer participation)
CREATE TABLE volunteer_hours (
  id INT AUTO_INCREMENT PRIMARY KEY,
  volunteer_id INT NOT NULL,
  event_id INT,
  hours DECIMAL(5,2),
  date_worked DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (volunteer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE SET NULL
);

-- sample data
INSERT INTO users (name, email, password, role, status, phone, address) VALUES
('Admin User', 'admin@relief.com', '$2b$10$xPQQZmVVsGve5xNbn16HNu2PKuQxHjdaw9xLNPCpHsvvSvtE3lmlW', 'admin', 'active', '1234567890', 'Relief HQ'),
('Alice Donor', 'alice@example.com', '$2b$10$xPQQZmVVsGve5xNbn16HNu2PKuQxHjdaw9xLNPCpHsvvSvtE3lmlW', 'user', 'active', '5551001', '123 Main St'),
('Tom Volunteer', 'tom@example.com', '$2b$10$xPQQZmVVsGve5xNbn16HNu2PKuQxHjdaw9xLNPCpHsvvSvtE3lmlW', 'volunteer', 'active', '5551002', '456 Oak Ave'),
('Sue Supervisor', 'sue@example.com', '$2b$10$xPQQZmVVsGve5xNbn16HNu2PKuQxHjdaw9xLNPCpHsvvSvtE3lmlW', 'supervisor', 'active', '5551003', '789 Pine Rd');

INSERT INTO events (name, description, date, image) VALUES
('Food Drive - Downtown', 'Collecting canned food and dry goods', '2026-02-01 09:00:00', null),
('Winter Clothing Drive', 'Warm clothing for families in need', '2026-01-15 10:00:00', null);

INSERT INTO donations (user_id, event_id, type, amount, anonymous) VALUES
(2, 1, 'money', 50.00, 0),
(2, 2, 'clothes', 0.00, 1);

INSERT INTO tasks (volunteer_id, event_id, description, status, priority, due_date) VALUES
(3, 1, 'Collect donations from drop points', 'pending', 'high', '2026-02-01 18:00:00'),
(3, 2, 'Sort clothes by size', 'in-progress', 'medium', '2026-01-20 17:00:00');

INSERT INTO volunteer_hours (volunteer_id, event_id, hours, date_worked) VALUES
(3, 1, 8.0, '2026-01-15'),
(3, 2, 6.5, '2026-01-16');

INSERT INTO notifications (user_id, message, read_status) VALUES
(2, 'Thank you for your donation to Food Drive!', 0),
(2, 'Winter Clothing Drive is starting soon.', 0);

INSERT INTO feedback (user_id, subject, message) VALUES
(2, 'Appreciation', 'Great app, easy to donate!');
