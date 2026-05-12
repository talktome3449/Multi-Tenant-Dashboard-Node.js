const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');

const authMiddleware = require('../../middlewares/auth.middleware');

/* REGISTER */
router.post(
  '/register',
  authController.register
);

/* LOGIN */
router.post(
  '/login',
  authController.login
);

router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
      success: true,
      user: req.user
    });
  }
);

module.exports = router;