const tenantService = require('./tenant.service');

/* CREATE */
const createTenant =
  async (req, res) => {
    try {
      const tenant = await tenantService.createTenant(req.body);
      res.status(201).json({
        success: true,
        message:
          'Tenant created successfully',
        data: tenant
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

/* GET */
const getTenants =
  async (req, res) => {
    try {
      const tenants = await tenantService.getTenants();
      res.status(200).json({
        success: true,
        data: tenants
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

const getTenantNames =
  async (req, res) => {
    try {
      const tenants =
        await tenantService
          .getTenantNames();
      res.status(200).json({
        success: true,
        data: tenants
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
};

module.exports = {
  createTenant,
  getTenants,
  getTenantNames
};