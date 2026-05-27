const router = require('express').Router();

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controller');

const verificarToken = require('../middlewares/auth.middleware');

const verificarRol = require('../middlewares/role.middleware');


// =========================
// TODAS ADMIN
// =========================

router.get(
  '/',
  verificarToken,
  verificarRol('admin'),
  getUsers
);


router.get(
  '/:id',
  verificarToken,
  verificarRol('admin'),
  getUserById
);


router.post(
  '/',
  verificarToken,
  verificarRol('admin'),
  createUser
);


router.put(
  '/:id',
  verificarToken,
  verificarRol('admin'),
  updateUser
);


router.delete(
  '/:id',
  verificarToken,
  verificarRol('admin'),
  deleteUser
);


module.exports = router;