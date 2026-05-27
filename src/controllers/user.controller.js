const User = require('../models/User');

const bcrypt = require('bcryptjs');


// =========================
// LISTAR USUARIOS
// =========================

const getUsers = async (req, res) => {

  try {

    const usuarios = await User.find()
      .select('-password');

    res.json(usuarios);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// =========================
// OBTENER USUARIO
// =========================

const getUserById = async (req, res) => {

  try {

    const usuario = await User.findById(req.params.id)
      .select('-password');

    if (!usuario) {

      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });

    }

    res.json(usuario);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// =========================
// CREAR USUARIO
// =========================

const createUser = async (req, res) => {

  try {

    const {
      nombre,
      email,
      password,
      rol,
      habilitado
    } = req.body;

    const existe = await User.findOne({ email });

    if (existe) {

      return res.status(400).json({
        mensaje: 'El email ya existe'
      });

    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuevoUsuario = new User({
      nombre,
      email,
      password: passwordHash,
      rol,
      habilitado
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
// ACTUALIZAR USUARIO
// =========================

const updateUser = async (req, res) => {

  try {

    const {
      nombre,
      email,
      password,
      rol,
      habilitado
    } = req.body;

    const data = {
      nombre,
      email,
      rol,
      habilitado
    };

    // actualizar password si viene

    if (password) {

      data.password = await bcrypt.hash(password, 10);

    }

    const usuarioActualizado = await User.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true
      }
    ).select('-password');

    if (!usuarioActualizado) {

      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });

    }

    res.json(usuarioActualizado);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// =========================
// ELIMINAR USUARIO
// =========================

const deleteUser = async (req, res) => {

  try {

    const usuarioEliminado = await User.findByIdAndDelete(
      req.params.id
    );

    if (!usuarioEliminado) {

      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });

    }

    res.json({
      mensaje: 'Usuario eliminado'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};