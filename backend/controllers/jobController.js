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

async function updateJob(req, res) {
  const jobId = Number(req.params.id);

  if (!Number.isInteger(jobId) || jobId <= 0) {
    return res.status(400).json({ error: 'Invalid job ID.' });
  }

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
    const existingJob = await jobModel.getJobById(jobId);
    if (!existingJob) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    if (existingJob.recruiter_id !== req.user.id) {
      return res
        .status(403)
        .json({ error: 'You can only update your own jobs.' });
    }

    await jobModel.updateJob(jobId, {
      title: cleanTitle,
      company_name: cleanCompany,
      location: cleanLocation,
      salary: cleanSalary,
      description: cleanDescription,
    });

    const updatedJob = await jobModel.getJobById(jobId);
    res.json({
      message: 'Job updated successfully!',
      job: updatedJob,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function deleteJob(req, res) {
  const jobId = Number(req.params.id);

  if (!Number.isInteger(jobId) || jobId <= 0) {
    return res.status(400).json({ error: 'Invalid job ID.' });
  }

  try {
    const existingJob = await jobModel.getJobById(jobId);
    if (!existingJob) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    if (existingJob.recruiter_id !== req.user.id) {
      return res
        .status(403)
        .json({ error: 'You can only delete your own jobs.' });
    }

    await jobModel.deleteJob(jobId);
    res.json({ message: 'Job deleted successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

async function patchJob(req, res) {
  const jobId = Number(req.params.id);

  if (!Number.isInteger(jobId) || jobId <= 0) {
    return res.status(400).json({ error: 'Invalid job ID.' });
  }

  const { title, company_name, location, salary, description } = req.body || {};

  if (
    title === undefined &&
    company_name === undefined &&
    location === undefined &&
    salary === undefined &&
    description === undefined
  ) {
    return res.status(400).json({
      error: 'Provide at least one field to update.',
    });
  }

  try {
    const existingJob = await jobModel.getJobById(jobId);
    if (!existingJob) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    if (existingJob.recruiter_id !== req.user.id) {
      return res
        .status(403)
        .json({ error: 'You can only update your own jobs.' });
    }

    const updatedData = {
      title:
        title !== undefined ? String(title ?? '').trim() : existingJob.title,
      company_name:
        company_name !== undefined
          ? String(company_name ?? '').trim()
          : existingJob.company_name,
      location:
        location !== undefined
          ? String(location ?? '').trim()
          : existingJob.location,
      salary:
        salary !== undefined
          ? String(salary ?? '').trim() || null
          : existingJob.salary,
      description:
        description !== undefined
          ? String(description ?? '').trim()
          : existingJob.description,
    };

    if (
      !updatedData.title ||
      !updatedData.company_name ||
      !updatedData.location ||
      !updatedData.description
    ) {
      return res.status(400).json({
        error: 'title, company_name, location, and description cannot be empty.',
      });
    }

    await jobModel.updateJob(jobId, updatedData);
    const updatedJob = await jobModel.getJobById(jobId);

    res.json({
      message: 'Job updated successfully!',
      job: updatedJob,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
}

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  patchJob,
  deleteJob,
};
