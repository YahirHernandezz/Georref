const express = require('express');
const UsersService = require('../services/usersService');

const router = express.Router();
const service = new UsersService();

// Obtener todos los usuarios
router.get('/', (req, res) => {
  const users = service.getAll();
  res.json(users);
});

// Obtener usuario por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const user = service.getById(id);

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'Usuario no encontrado' });
  }
});

// Crear nuevo usuario
router.post('/', (req, res) => {
  const body = req.body;

  if (!body.name || !body.username || !body.password) {
    return res.status(400).json({
      error: 'Faltan campos requeridos: name, username, password'
    });
  }

  const newUser = service.create(body);

  res.status(201).json({
    message: 'Usuario creado exitosamente',
    data: newUser
  });
});

// Actualizar usuario
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const user = service.update(id, body);
    res.json({
      message: 'Usuario actualizado exitosamente',
      data: user
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// Eliminar usuario
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  try {
    const respuesta = service.delete(id);
    res.json({
      message: 'Usuario eliminado exitosamente',
      ...respuesta
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

module.exports = router;
