const express = require('express');
const {
    createJob,
    getAllJobs,
    getJobById,
} = require('../controllers/jobController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Only logged-in recruiters can create a job
router.post('/', protect, requireRole('recruiter'), createJob);

// Public: anyone can view all jobs or one job
router.get('/', getAllJobs);
router.get('/:id', getJobById);

module.exports = router;
