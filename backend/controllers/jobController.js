const jobModel = require('../models/jobModel');

async function createJob(req, res) {
  const { title, company_name, location, salary, description } = req.body || {};

  const cleanTitle = String(title || '').trim();
  const cleanCompany = String(company_name || '').trim();
  const cleanLocation = String(location || '').trim();
  const cleanSalary = String(salary || '').trim() || null;
  const cleanDescription = String(description || '').trim();

  if (!cleanTitle || !cleanCompany || !cleanLocation || !cleanDescription) {
    return res.status(400).json({
      error: 'title, company_name, location, and description are required.',
    });
  }

  try {
    const jobId = await jobModel.createJob({
      recruiter_id: req.user.id,
      title: cleanTitle,
      company_name: cleanCompany,
      location: cleanLocation,
      salary: cleanSalary,
      description: cleanDescription,
    });

    const job = await jobModel.getJobById(jobId);

    res.status(201).json({
      message: 'Job created successfully!',
      job,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function getAllJobs(req, res) {
  try {
    const jobs = await jobModel.getAllJobs();
    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function getJobById(req, res) {
  const jobId = Number(req.params.id);

  if (!Number.isInteger(jobId) || jobId <= 0) {
    return res.status(400).json({ error: 'Invalid job ID.' });
  }

  try {
    const job = await jobModel.getJobById(jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    res.json({ job });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

module.exports = { createJob, getAllJobs, getJobById };
