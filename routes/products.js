const express = require('express');
const router = express.Router();
const { faker } = require('@faker-js/faker');

// Función para crear productos (Id, image, productName,
// description, price, stock, categoryId, brandId)
function crearProduct(id, categoryId, brandId) { // Recibimos
  return {
    id,
    image: faker.image.url(),
    productName: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.commerce.price(),
    stock: faker.number.int({ min: 0, max: 100 }),
    categoryId,
    brandId // Relaciones con categories.js y brands.js
  };
}

const products = Array.from({ length: 50 }, (_, i) =>
  crearProduct(i + 1,
    faker.number.int({ min: 1, max: 10 }), // categoryId random
    faker.number.int({ min: 1, max: 10 }))); // brandId random

// ENDPOINT OBTENER TODOS LOS PRODUCTOS
router.get('/', (req, res) => {
  res.json(products);
});

// ENDPOINT OBTENER PRODUCTOS POR ID
router.get('/:id', (req, res) => {
  const productId = parseInt(req.params.id);

  // Buscar el producto en la lista generada
  const product = products.find(p => p.id === productId);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Producto no encontrado' });
  }
});

// ENDPOINT OBTENER PRODUCTOS POR CATEGORY
router.get('/category/:categoryId', (req, res) => {
  const categoryId = parseInt(req.params.categoryId);

  const productsByCategory = products.filter(p => p.categoryId === categoryId);

  if (productsByCategory.length > 0) {
    res.json(productsByCategory);
  } else {
    res.json([]); // Devolver array vacío si no hay productos de esa categoría
  }
});

// ENDPOINT OBTENER PRODUCTOS POR BRAND
router.get('/brand/:brandId', (req, res) => {
  const brandId = parseInt(req.params.brandId);

  const productsByBrand = products.filter(p => p.brandId === brandId);

  if (productsByBrand.length > 0) {
    res.json(productsByBrand);
  } else {
    res.json([]); // Devolver array vacío si no hay productos de esa marca
  }
});

//* ENDPOINT CREAR PRODUCTO (CREATE) - Antes solo retornaba el body ******************************
router.post('/', (req, res) => {
    const { image, productName, description, price, stock, categoryId, brandId } = req.body;

    // Validaciones básicas
    if (!productName || !description || !price || stock === undefined || !categoryId || !brandId) {
        return res.status(400).json({
            error: 'Faltan campos requeridos: productName, description, price, stock, categoryId, brandId'
        });
    }

    // Validar que price y stock sean números válidos
    if (isNaN(price) || isNaN(stock) || price < 0 || stock < 0) {
        return res.status(400).json({
            error: 'Price y stock deben ser números positivos'
        });
    }

    // Validar que categoryId y brandId sean números válidos
    if (isNaN(categoryId) || isNaN(brandId) || categoryId < 1 || brandId < 1) {
        return res.status(400).json({
            error: 'categoryId y brandId deben ser números válidos mayores a 0'
        });
    }

    const newProduct = {
        id: products.length + 1,
        image: image || faker.image.url(), // Si no se proporciona, usar faker
        productName,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId: parseInt(categoryId),
        brandId: parseInt(brandId)
    };

    products.push(newProduct);
    res.status(201).json({
        message: 'Producto creado exitosamente',
        data: newProduct
    });
});

//* ENDPOINT ACTUALIZAR PRODUCTO (UPDATE) ************************
router.patch('/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const { image, productName, description, price, stock, categoryId, brandId } = req.body;
    const product = products.find(p => p.id === productId);
    if (product) {
        // Validar números si se proporcionan
        if (price !== undefined && (isNaN(price) || price < 0)) {
            return res.status(400).json({
                error: 'Price debe ser un número positivo'
            });
        }
        if (stock !== undefined && (isNaN(stock) || stock < 0)) {
            return res.status(400).json({
                error: 'Stock debe ser un número positivo'
            });
        }
        if (categoryId !== undefined && (isNaN(categoryId) || categoryId < 1)) {
            return res.status(400).json({
                error: 'categoryId debe ser un número válido mayor a 0'
            });
        }
        if (brandId !== undefined && (isNaN(brandId) || brandId < 1)) {
            return res.status(400).json({
                error: 'brandId debe ser un número válido mayor a 0'
            });
        }
        // Actualizar solo los campos proporcionados
        if (image) product.image = image;
        if (productName) product.productName = productName;
        if (description) product.description = description;
        if (price !== undefined) product.price = parseFloat(price);
        if (stock !== undefined) product.stock = parseInt(stock);
        if (categoryId !== undefined) product.categoryId = parseInt(categoryId);
        if (brandId !== undefined) product.brandId = parseInt(brandId);

        res.json({
            message: 'Producto actualizado exitosamente',
            data: product
        });
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

//* ENDPOINT ELIMINAR PRODUCTO (DELETE) **********************
router.delete('/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex !== -1) {
        products.splice(productIndex, 1);
        res.json({
            message: 'Producto eliminado exitosamente',
            id: productId
        });
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

module.exports = router;
