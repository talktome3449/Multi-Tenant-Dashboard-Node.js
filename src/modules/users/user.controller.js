const userService = require('./user.service');

/* CREATE */
const createUser =
  async (req, res) => {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json({
        success: true,
        message:
          'User created successfully',
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

/* GET */
const getUsers =
  async (req, res) => {
    try {
      const users = await userService.getUsers();
      res.status(200).json({
        success: true,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

/* UPDATE */
const updateUser =
  async (req, res) => {
    try {
      const user =
        await userService.updateUser(
          req.params.id,
          req.body
        );
      res.status(200).json({
        success: true,
        message:
          'User updated successfully',
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

/* DELETE */
const deleteUser =
  async (req, res) => {
    try {
      await userService.deleteUser(
        req.params.id
      );
      res.status(200).json({
        success: true,
        message:
          'User deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};


module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser
};