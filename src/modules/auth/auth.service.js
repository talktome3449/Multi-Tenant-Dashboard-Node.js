const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const LoginUser = require('../../models/login-user.model');

const registerUser =
  async (payload) => {
    /* HASH PASSWORD */
    const hashedPassword =
      await bcrypt.hash(
        payload.password,
        10
      );
    const user =
      await LoginUser.create({
        username: payload.username,
        email: payload.email,
        password: hashedPassword,
        role: payload.role
      });
    return user;
};

const loginUser =
  async (payload) => {
    const user =
      await LoginUser.findOne({
        email: payload.email
      });
    if (!user) {
      throw new Error(
        'Invalid Email'
      );
    }
    /* PASSWORD MATCH */
    const isMatch =
      await bcrypt.compare(
        payload.password,
        user.password
      );
    if (!isMatch) {
      throw new Error(
        'Invalid Password'
      );
    }

    /* JWT TOKEN */
    const accessToken =
      jwt.sign(
        {
          id: user._id,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: '1h'
        }
      );
    return {
      accessToken,
      user: {
        id: user._id,
        username:
          user.username,
        role:
          user.role
      }
    };
};

module.exports = {
  registerUser,
  loginUser
};