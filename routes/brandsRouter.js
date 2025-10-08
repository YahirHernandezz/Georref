const express = require('express');

const BrandsService = require('../services/brandsService');

const router = express.Router();
const service = new BrandsService();

//Obtener brands
router.get('/', (req, res) => {
  const brands = service.getAll();
  res.json(brands);
});

//Obtener brand id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const brand = service.getById(id);

  if (brand) {
    res.json(brand);
  } else {
    res.status(404).json({ error: 'Marca no encontrada' });
  }
});

//Crear nueva brand
router.post('/', (req, res) => {
  const body = req.body;

  if (!body.brandName || !body.description) {
    return res.status(400).json({
      error: 'Faltan campos requeridos: brandName, description'
    });
  }

  const newBrand = service.create(body);

  res.status(201).json({
    message: 'Marca creada exitosamente',
    data: newBrand
  });
});

//Actualizar brand
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;

  try {
    const brand = service.update(id, body);
    res.json({
      message: 'Marca actualizada exitosamente',
      data: brand
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

//Eliminar brand
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  try {
    const respuesta = service.delete(id);
    res.json({
      message: 'Marca eliminada exitosamente',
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

// // Función para crear brand (id, brandname, description, active)
// function crearBrand(id) {
//   return {
//     id,
//     brandName: faker.company.name(),
//     description: faker.lorem.sentence(),
//     active: faker.datatype.boolean()
//   };
// }

// const brands = Array.from({ length: 10 }, (_, i) => crearBrand(i + 1));

// // ENDPOINT OBTENER TODAS LAS BRANDS
// router.get('/', (req, res) => {
//   res.json(brands);
// });

// // ENDPOINT OBTENER LAS BRANDS POR ID
// router.get('/:id', (req, res) => {
//   const brandId = parseInt(req.params.id);

//   const brand = brands.find(b => b.id === brandId);

//   if (brand) {
//     res.json(brand);
//   } else {
//     res.status(404).json({ error: 'Marca no encontrada' });
//   }
// });

// //* ENDPOINT CREAR BRAND (CREATE) ************************************
// router.post('/', (req, res) => {
//     const { brandName, description, active } = req.body;
//     if (!brandName || !description) {
//         return res.status(400).json({
//             error: 'Faltan campos requeridos: brandName, description'
//         });
//     }

//     // Verificar si la marca ya existe
//     // const existingBrand = brands.find(b =>
//     //     b.brandName.toLowerCase() === brandName.toLowerCase()
//     // );
//     // if (existingBrand) {
//     //     return res.status(409).json({
//     //         error: 'La marca ya existe'
//     //     });
//     // }

//     const newBrand = {
//         id: brands.length + 1,
//         brandName,
//         description,
//         active: active !== undefined ? active : true // Por defecto activa
//     };

//     brands.push(newBrand);
//     res.status(201).json({
//         message: 'Marca creada exitosamente',
//         data: newBrand
//     });
// });

// //* ENDPOINT ACTUALIZAR BRAND (UPDATE) ************************************
// router.patch('/:id', (req, res) => {
//     const brandId = parseInt(req.params.id);
//     const { brandName, description, active } = req.body;

//     const brand = brands.find(b => b.id === brandId);

//     if (brand) {
//         if (brandName && brandName.toLowerCase() !== brand.brandName.toLowerCase()) {
//             const existingBrand = brands.find(b =>
//                 b.brandName.toLowerCase() === brandName.toLowerCase()
//             );
//             if (existingBrand) {
//                 return res.status(409).json({
//                     error: 'El nombre de marca ya existe'
//                 });
//             }
//         }

//         if (brandName) brand.brandName = brandName;
//         if (description) brand.description = description;
//         if (active !== undefined) brand.active = active;

//         res.json({
//             message: 'Marca actualizada exitosamente',
//             data: brand
//         });
//     } else {
//         res.status(404).json({ error: 'Marca no encontrada' });
//     }
// });

// //* ENDPOINT ELIMINAR BRAND (DELETE) *********************************
// router.delete('/:id', (req, res) => {
//     const brandId = parseInt(req.params.id);
//     const brandIndex = brands.findIndex(b => b.id === brandId);

//     if (brandIndex !== -1) {
//         brands.splice(brandIndex, 1);
//         res.json({
//             message: 'Marca eliminada exitosamente',
//             id: brandId
//         });
//     } else {
//         res.status(404).json({ error: 'Marca no encontrada' });
//     }
// });

// module.exports = router;
