const express = require('express');

const router = express.Router();
const userController = require('./user.controller');

/* router.post(
  '/',
  tenantController.createTenant
); */
router.get(
  '/',
  userController.getUsers
);

/* POST */
router.post('/', (req, res, next) => {
  next();
}, userController.createUser);

/* UPDATE */
router.put(
  '/:id',
  userController.updateUser
);

/* DELETE */
router.delete(
  '/:id',
  userController.deleteUser
);

/* GET */
/* router.get('/', (req, res) => {
  res.send('GET WORKING');
}, tenantController.getTenants); */

module.exports = router;