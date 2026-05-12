const Tenant = require('./tenant.model');

const createTenant = async (payload) => {

  /* FIND LAST TENANT */
  const lastTenant = await Tenant
    .findOne()
    .sort({ _id: -1 });
  let nextNumber = 1001;
  if (lastTenant?.tenantId) {
    const currentNumber =
      parseInt(
        lastTenant.tenantId.split('-')[1]
      );
    nextNumber = currentNumber + 1;
  }
  const tenantId = `TEN-${nextNumber}`;
  /* STATIC DATA */
  /* const tenantData = {
    tenantId,
    companyName: 'Nova Retail Solutions',
    industry: 'Retail',
    plan: 'Enterprise',
    users: 245,
    activeUsers: 221,
    monthlyRevenue: 12500,
    status: 'Active',
    country: 'India',
    adminName: 'Amit Sharma',
    createdAt: new Date().toISOString().split('T')[0]
  }; */
  /* Dynamic Data */
  const tenantData = {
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
};

  const tenant = await Tenant.create(tenantData);
  console.log("My tenant", tenant);
  return tenant;
};

/* GET ALL TENANTS */
const getTenants = async () => {
  return await Tenant.find();
};

const getTenantNames =
  async () => {
    return await Tenant.find(
      {},
      {
        tenantId: 1,
        companyName: 1
      }
    );
};

module.exports = {
  createTenant,
  getTenants,
  getTenantNames
};