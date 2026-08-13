import express from 'express';
import { register, login, logout, updateMe, forgotPassword, resetPassword, updateAvatar, updateMyPassword, deleteMe } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { uploadUserAvatar } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);

router.post('/forgotPassword', forgotPassword);
router.post('/resetPassword', resetPassword);

// Example of a protected route test
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user
    }
  });
});

// Update profile details
router.put('/me', protect, updateMe);
router.put('/updateMyPassword', protect, updateMyPassword);
router.delete('/deleteMe', protect, deleteMe);
router.put('/avatar', protect, uploadUserAvatar, updateAvatar);

export default router;
