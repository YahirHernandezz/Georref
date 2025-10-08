//const productsRouter = require('./productsRouter');
const usersRouter = require('./usersRouter');
const categoriesRouter = require('./categoriesRouter');
const brandsRouter = require('./brandsRouter');
const productsRouter = require('./products');
const moviesRouter = require('./moviesRouter');

function routerApi(app){
  app.use('/users', usersRouter);
  app.use('/categories', categoriesRouter);
  app.use('/brands', brandsRouter);
  app.use('/products', productsRouter);
  app.use('/movies', moviesRouter);
}

module.exports = routerApi;
