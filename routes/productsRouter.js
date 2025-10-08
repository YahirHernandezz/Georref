const express = require("express");

const productsService = require('../services/productsService');

const router = express.Router();
const service = new productsService();

//?~~~~~~~~ EJERCICIO CLASE ~~~~~~~~~~~

//Query
router.get("/", (req, res) => {
  const products = service.getAll();
  res.json(products);

});

//Agarra el id que se busque en la ruta
router.get("/:id", (req, res) => {
  const {id} = req.params;
  const product = service.getById(id);
  res.json(product);
});

//Crear nuevo producto
router.post("/", (req, res) => {
  const body = req.body;
  const newProduct = service.create(body);

  res.status(201).json({
    message: "producto creado",
    data: newProduct,
  });
});

//Actualizar
router.patch("/:id", (req, res) => {
  const {id} = req.params;
  const body = req.body;
  const product = service.update(id, body);
  res.json(product);
});

//Eliminar
router.delete("/:id", (req, res) => {
  const {id} = req.params;
  const respuesta = service.delete(id);
  res.json(respuesta);
});
