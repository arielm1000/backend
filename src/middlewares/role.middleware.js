const verificarRol = (...rolesPermitidos) => {

  return (req, res, next) => {

    try {

      // usuario viene del JWT

      const usuario = req.usuario;

      // verificar existencia

      if (!usuario) {

        return res.status(401).json({
          mensaje: 'No autenticado'
        });

      }

      // verificar rol

      if (!rolesPermitidos.includes(usuario.rol)) {

        return res.status(403).json({
          mensaje: 'No autorizado'
        });

      }

      next();

    } catch (error) {

      return res.status(500).json({
        error: error.message
      });

    }

  };

};

module.exports = verificarRol;