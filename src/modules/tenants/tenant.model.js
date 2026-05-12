const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema({
  tenantId: {
    type: String,
    unique: true
  },
  companyName: {
    type: String,
    required: true
  },
  industry: String,
  plan: String,
  users: Number,
  activeUsers: Number,
  monthlyRevenue: Number,
  status: String,
  country: String,
  adminName: String,
  createdAt: String
});

module.exports = mongoose.model('Tenant', tenantSchema);