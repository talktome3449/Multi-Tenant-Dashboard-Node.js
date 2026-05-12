const User = require('./user.model');

const createUser = async (payload) => {

  /* FIND LAST USER */
  const lastUser = await User
    .findOne()
    .sort({ _id: -1 });
  let nextNumber = 10001;
  if (lastUser?.userId) {
    const currentNumber =
      parseInt(
        lastUser.userId.split('-')[1]
      );
    nextNumber = currentNumber + 1;
  }
  const userId = `U-${nextNumber}`;
  /* STATIC DATA */
  /* const userData = {
    userId,
    userName: "Deepak",
    email: "deepak@yopmail.com",
    role: "Manager",
    tenant: 'Nova Retail Solutions',
    status: 'Active',
    createdAt: new Date().toISOString().split('T')[0]
  }; */
  const userData = {
    userId,
    userName: payload.username,
    email: payload.email,
    role: payload.role,
    tenant: payload.tenant,
    status: payload.status,
    createdAt: new Date().toISOString().split('T')[0]
  };
  /* Dynamic Data */
  /* const tenantData = {
    tenantId,
    companyName:payload.companyName,
    industry:payload.industry,
    plan:payload.plan,
    users:payload.totalUsers,
    activeUsers:payload.activeUsers,
    monthlyRevenue:payload.monthlyRevenue,
    status:payload.status,
    country:payload.country,
    adminName:payload.adminName,
    createdAt:new Date().toISOString().split('T')[0]
}; */

  const user = await User.create(userData);
  return user;
};

/* GET ALL TENANTS */
const getUsers = async () => {
  return await User.find();
};

/* UPDATE */
const updateUser =
  async (id, payload) => {
    return await User.findByIdAndUpdate(
      id,
      payload,
      { new: true}
    );
};

/* DELETE */
const deleteUser =
  async (id) => {
    return await User.findByIdAndDelete(id);

};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser
};