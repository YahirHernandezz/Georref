const express = require('express');
const routerApi = require('./routes/rutas');
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola desde mi server en Express");
});

app.get("/nuevaruta", (req, res) => {
  res.send("Hola desde mi nueva ruta"); //localhost:3000/nuevaruta
})

routerApi(app);

app.listen(port, ()=>{
  console.log("My server is working on port " + port);
});

/*
localhost:3000/products
app.get("/products", (req, res) => {
  const products = [];
  for(let index = 0; index < 10; index++){
    products.push({
      name: faker.commerce.productName(),
      price: parseInt(faker.commerce.price(), 10),
      image: faker.image.imageUrl()
    });
  }
  res.json(products);
});

app.get("/categories/:categoryId/products/:productId", (req, res) => {
  const {categoryId, productId} = req.params;
  res.json({
    categoryId,
    productId
  });
});

//Parametro de query
app.get("/users", (req, res) => {
  const { username, lastname } = req.query;
  if(username && lastname){
    res.json({
      username,
      lastname
    });
  } else {
    res.send("No hay parametros query");
  }
});
*/



