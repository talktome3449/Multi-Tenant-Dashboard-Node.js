const express = require('express');

const router = express.Router();
const tenantController = require('./tenant.controller');

/* router.post(
  '/',
  tenantController.createTenant
); */
router.get(
  '/',
  tenantController.getTenants
);

/* POST */
router.post('/', (req, res, next) => {
  next();
}, tenantController.createTenant);

/* GET */
/* router.get('/', (req, res) => {
  res.send('GET WORKING');
}, tenantController.getTenants); */

router.get(
  '/names',
  tenantController.getTenantNames
);

module.exports = router;