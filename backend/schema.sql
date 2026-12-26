CREATE DATABASE IF NOT EXISTS job_tracker;

USE job_tracker;


create table IF NOT EXISTS users(
   id INT AUTO_INCREMENT PRIMARY KEY,
   username VARCHAR(100) NOT NULL,
   email VARCHAR(100) NOT NULL UNIQUE,
   password VARCHAR(255) NOT NULL,
   role ENUM('job_seeker', 'recruiter') NOT NULL,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id varchar(100),
  company_name VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  status ENUM('Applied', 'Interview', 'Selected', 'Rejected') NOT NULL DEFAULT 'Applied',
  job_link varchar(255),
  description text,
  applied_date DATE NOT NULL
);

