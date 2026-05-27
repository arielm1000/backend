const router = require('express').Router();

const {
  register,
  login
} = require('../controllers/auth.controller');

const verificarToken = require('../middlewares/auth.middleware');
const verificarRol = require('../middlewares/role.middleware');

// =====================
// PUBLICAS
// =====================
router.post('/register', register);

router.post('/login', login);

// =====================
// PRIVADAS
// =====================
router.get('/perfil', verificarToken, (req, res) => {

  res.json({
    mensaje: 'Ruta privada',
    usuario: req.usuario
  });

});

// =====================
// ADMIN
// =====================
router.get(
  '/admin',

  verificarToken,

  verificarRol('admin'),

  (req, res) => {

    res.json({
      mensaje: 'Bienvenido administrador'
    });

  }
);

module.exports = router;