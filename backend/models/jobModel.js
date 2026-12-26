const db = require('../config/db');

async function createJob({
  recruiter_id,
  title,
  company_name,
  location,
  salary,
  description,
}) {
  const [result] = await db.query(
    `INSERT INTO jobs (recruiter_id, title, company_name, location, salary, description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [recruiter_id, title, company_name, location, salary, description]
  );
  return result.insertId;
}

async function getAllJobs() {
  const [rows] = await db.query(
    `SELECT j.*, u.username AS recruiter_name
     FROM jobs j
     JOIN users u ON j.recruiter_id = u.id
     ORDER BY j.created_at DESC`
  );
  return rows;
}

async function getJobById(id) {
  const [rows] = await db.query(
    `SELECT j.*, u.username AS recruiter_name
     FROM jobs j
     JOIN users u ON j.recruiter_id = u.id
     WHERE j.id = ?`,
    [id]
  );
  return rows[0];
}

async function updateJob(
  id,
  { title, company_name, location, salary, description }
) {
  const [result] = await db.query(
    `UPDATE jobs
     SET title = ?, company_name = ?, location = ?, salary = ?, description = ?
     WHERE id = ?`,
    [title, company_name, location, salary, description, id]
  );
  return result.affectedRows;
}

async function deleteJob(id) {
  const [result] = await db.query('DELETE FROM jobs WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = { createJob, getAllJobs, getJobById, updateJob, deleteJob };
