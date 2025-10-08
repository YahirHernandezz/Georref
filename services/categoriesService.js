const { faker } = require('@faker-js/faker');

class CategoriesService {
  constructor() {
    this.categories = [];
    this.currentId = 1;
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let index = 0; index < limit; index++) {
      this.categories.push({
        id: this.currentId++,
        categoryName: faker.commerce.department(),
        description: faker.lorem.sentence(),
        active: faker.datatype.boolean()
      });
    }
  }

  create(data) {
    const newCategory = {
      id: this.currentId++,
      ...data,
      active: data.active !== undefined ? data.active : true
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  getAll() {
    return this.categories;
  }

  getById(id) {
    return this.categories.find(item => item.id == id);
  }

  update(id, changes) {
    const index = this.categories.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('Category Not Found');
    }

    this.categories[index] = {
      ...this.categories[index],
      ...changes
    };

    return this.categories[index];
  }

  delete(id) {
    const index = this.categories.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('Category Not Found');
    }
    this.categories.splice(index, 1);
    return { id };
  }
}

module.exports = CategoriesService;
