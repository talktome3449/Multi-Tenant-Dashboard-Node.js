const mongoose = require('mongoose');

const loginUserSchema =
  new mongoose.Schema({
    username: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: [
        'admin',
        'manager',
        'viewer'
      ]
    }
  }, {
    timestamps: true
  });

module.exports = mongoose.model('LoginUser', loginUserSchema);