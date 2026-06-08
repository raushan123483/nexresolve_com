const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getUserComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
  getAnalytics,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// User routes
router.post('/', createComplaint);
router.get('/my', getUserComplaints);

// Admin-only routes
router.get('/analytics', authorize('admin'), getAnalytics);
router.get('/', authorize('admin'), getAllComplaints);
router.put('/:id/status', authorize('admin'), updateComplaintStatus);
router.delete('/:id', authorize('admin'), deleteComplaint);

// Shared route (user sees own, admin sees all)
router.get('/:id', getComplaintById);

module.exports = router;