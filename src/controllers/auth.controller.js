const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// =========================
// REGISTER
// =========================

const register = async (req, res) => {
  try {
    const {
      nombre,
      email,
      password,
      rol
    } = req.body;
    const existeUsuario = await User.findOne({ email });
    if (existeUsuario) {
      return res.status(400).json({
        mensaje: 'El email ya existe'
      });

    }
    const passwordHash = await bcrypt.hash(password, 10);
    const nuevoUsuario = new User({
      nombre,
      email,
      password: passwordHash,
      rol
    });
    await nuevoUsuario.save();

    res.status(201).json({
      mensaje: 'Usuario creado'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

// =========================
// LOGIN
// =========================

const login = async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body;

    // verificar usuario
    const usuario = await User.findOne({ email });
    if (!usuario) {
      return res.status(400).json({
        mensaje: 'Usuario o password incorrecto'
      });
    }
    // verificar habilitado
    if (!usuario.habilitado) {
      return res.status(403).json({
        mensaje: 'Usuario deshabilitado'
      });
    }
    // verificar password
    const passwordCorrecto = await bcrypt.compare(
      password,
      usuario.password
    );
    if (!passwordCorrecto) {
      return res.status(400).json({
        mensaje: 'Usuario o password incorrecto'
      });
    }
    // generar token
    const token = jwt.sign(
      {
        id: usuario._id,
        rol: usuario.rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );
    // respuesta
    res.json({
      mensaje: 'Login correcto',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  register,
  login
};