const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  updateUser,
  deleteUser,
  getUserDashboard,
  getAdminDashboard,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/dashboard', getUserDashboard);
router.get('/admin-dashboard', authorize('admin'), getAdminDashboard);
router.get('/', authorize('admin'), getAllUsers);
router.put('/:id', updateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;