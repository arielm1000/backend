const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    // verificar si existe header

    if (!authHeader) {

      return res.status(401).json({
        mensaje: 'Token requerido'
      });

    }

    // verificar formato Bearer TOKEN

    const token = authHeader.split(' ')[1];

    if (!token) {

      return res.status(401).json({
        mensaje: 'Token inválido'
      });

    }

    // verificar token

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // guardar usuario en request

    req.usuario = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      mensaje: 'Token inválido'
    });

  }

};

module.exports = verificarToken;