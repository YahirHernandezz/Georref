const { faker } = require('@faker-js/faker');

class BrandsService {
  constructor() {
    this.brands = [];
    this.currentId = 1;
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let index = 0; index < limit; index++) {
      this.brands.push({
        id: this.currentId++,
        brandName: faker.company.name(),
        description: faker.lorem.sentence(),
        active: faker.datatype.boolean()
      });
    }
  }

  create(data) {
    const newBrand = {
      id: this.currentId++,
      ...data,
      active: data.active !== undefined ? data.active : true
    };
    this.brands.push(newBrand);
    return newBrand;
  }

  getAll() {
    return this.brands;
  }

  getById(id) {
    return this.brands.find(item => item.id == id);
  }

  update(id, changes) {
    const index = this.brands.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('Brand Not Found');
    }

    this.brands[index] = {
      ...this.brands[index],
      ...changes
    };

    return this.brands[index];
  }

  delete(id) {
    const index = this.brands.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('Brand Not Found');
    }
    this.brands.splice(index, 1);
    return { id };
  }
}

module.exports = BrandsService;
