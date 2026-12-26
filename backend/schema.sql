CREATE DATABASE IF NOT EXISTS job_tracker;

USE job_tracker;

CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  status ENUM('Applied', 'Interview', 'Selected', 'Rejected') NOT NULL DEFAULT 'Applied',
  applied_date DATE NOT NULL
);
