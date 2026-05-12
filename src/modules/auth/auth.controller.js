const authService = require('./auth.service');

const register =
  async (req, res) => {
    try {
      const user =
        await authService
          .registerUser(req.body);
      res.status(201).json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

const login =
  async (req, res) => {
    try {
      const response =
        await authService
          .loginUser(req.body);
      res.status(200).json({
        success: true,
        data: response
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message
      });
    }
};

module.exports = {
  register,
  login
};