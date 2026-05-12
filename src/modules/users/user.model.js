const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: {
    type: String,
    unique: true
  },
  userName: {
    type: String,
    required: true
  },
  email: String,
  role: String,
  tenant: String,
  status: String
});

module.exports = mongoose.model('User', userSchema);