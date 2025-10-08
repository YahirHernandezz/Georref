const express = require('express');
const CategoriesService = require('../services/categoriesService');

const router = express.Router();
const service = new CategoriesService();

// Obtener todas las categorías
router.get('/', (req, res) => {
  const categories = service.getAll();
  res.json(categories);
});

// Obtener categoría por ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const category = service.getById(id);

  if (category) {
    res.json(category);
  } else {
    res.status(404).json({ error: 'Categoría no encontrada' });
  }
});

// Crear nueva categoría
router.post('/', (req, res) => {
  const body = req.body;

  if (!body.categoryName || !body.description) {
    return res.status(400).json({
      error: 'Faltan campos requeridos: categoryName, description'
    });
  }

  const newCategory = service.create(body);

  res.status(201).json({
    message: 'Categoría creada exitosamente',
    data: newCategory
  });
});

// Actualizar categoría
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const category = service.update(id, body);
    res.json({
      message: 'Categoría actualizada exitosamente',
      data: category
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// Eliminar categoría
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  try {
    const respuesta = service.delete(id);
    res.json({
      message: 'Categoría eliminada exitosamente',
      ...respuesta
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

module.exports = router;

// const express = require('express');
// const router = express.Router();
// const { faker } = require('@faker-js/faker');

// // Función para crear categoria (id, categoryname, description, active)
// function crearCategory(id) {
//   return {
//     id,
//     categoryName: faker.commerce.department(),
//     description: faker.lorem.sentence(),
//     active: faker.datatype.boolean() // Esta habilitada o no
//   };
// }

// // Generar la lista de categorías una sola vez al inicializar
// const categories = Array.from({ length: 10 }, (_, i) => crearCategory(i + 1));

// // ENDPOINT OBTENER TODAS LAS CATEGORIAS (READ)
// router.get('/', (req, res) => {
//   res.json(categories);
// });

// // ENDPOINT OBTENER LAS CATEGORIAS POR ID
// router.get('/:id', (req, res) => {
//   const categoryId = parseInt(req.params.id);

//   // Buscar la categoría en la lista generada
//   const category = categories.find(c => c.id === categoryId);

//   if (category) {
//     res.json(category);
//   } else {
//     res.status(404).json({ error: 'Categoría no encontrada' });
//   }
// });

// //* ENDPOINT CREAR CATEGORIA (CREATE) ****************************
// router.post('/', (req, res) => {
//     const { categoryName, description, active } = req.body;
//     if (!categoryName || !description) {
//         return res.status(400).json({
//             error: 'Faltan campos requeridos: categoryName, description'
//         });
//     }
//     const existingCategory = categories.find(c =>
//         c.categoryName.toLowerCase() === categoryName.toLowerCase()
//     );
//     if (existingCategory) {
//         return res.status(409).json({
//             error: 'La categoría ya existe'
//         });
//     }
//     const newCategory = {
//         id: categories.length + 1,
//         categoryName,
//         description,
//         active: active !== undefined ? active : true // Por defecto activa
//     };
//     categories.push(newCategory);
//     res.status(201).json({
//         message: 'Categoría creada exitosamente',
//         data: newCategory
//     });
// });

// //* ENDPOINT ACTUALIZAR CATEGORIA (UPDATE) ****************************
// router.patch('/:id', (req, res) => {
//     const categoryId = parseInt(req.params.id);
//     const { categoryName, description, active } = req.body;

//     const category = categories.find(c => c.id === categoryId);

//     if (category) {
//         if (categoryName && categoryName.toLowerCase() !== category.categoryName.toLowerCase()) {
//             const existingCategory = categories.find(c =>
//                 c.categoryName.toLowerCase() === categoryName.toLowerCase()
//             );
//             if (existingCategory) {
//                 return res.status(409).json({
//                     error: 'El nombre de categoría ya existe'
//                 });
//             }
//         }
//         if (categoryName) category.categoryName = categoryName;
//         if (description) category.description = description;
//         if (active !== undefined) category.active = active;
//         res.json({
//             message: 'Categoría actualizada exitosamente',
//             data: category
//         });
//     } else {
//         res.status(404).json({ error: 'Categoría no encontrada' });
//     }
// });

// //* ENDPOINT ELIMINAR CATEGORIA (DELETE) ****************************
// router.delete('/:id', (req, res) => {
//     const categoryId = parseInt(req.params.id);
//     const categoryIndex = categories.findIndex(c => c.id === categoryId);

//     if (categoryIndex !== -1) {
//         categories.splice(categoryIndex, 1);
//         res.json({
//             message: 'Categoría eliminada exitosamente',
//             id: categoryId
//         });
//     } else {
//         res.status(404).json({ error: 'Categoría no encontrada' });
//     }
// });

// module.exports = router;
