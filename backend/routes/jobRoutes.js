const express = require('express');
const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    patchJob,
    deleteJob,
} = require('../controllers/jobController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Only logged-in recruiters can create, update, or delete jobs
router.post('/', protect, requireRole('recruiter'), createJob);
router.put('/:id', protect, requireRole('recruiter'), updateJob);
router.patch('/:id', protect, requireRole('recruiter'), patchJob);
router.delete('/:id', protect, requireRole('recruiter'), deleteJob);

// Public: anyone can view all jobs or one job
router.get('/', getAllJobs);
router.get('/:id', getJobById);

module.exports = router;
