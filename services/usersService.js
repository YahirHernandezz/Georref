const { faker } = require('@faker-js/faker');

class UsersService {
  constructor() {
    this.users = [];
    this.currentId = 1;
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let index = 0; index < limit; index++) {
      this.users.push({
        id: this.currentId++,
        name: faker.person.fullName(),
        username: faker.internet.username(),
        password: faker.internet.password()
      });
    }
  }

  create(data) {
    const newUser = {
      id: this.currentId++,
      ...data
    };
    this.users.push(newUser);
    return newUser;
  }

  getAll() {
    return this.users;
  }

  getById(id) {
    return this.users.find(item => item.id == id);
  }

  update(id, changes) {
    const index = this.users.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('User Not Found');
    }

    this.users[index] = {
      ...this.users[index],
      ...changes
    };

    return this.users[index];
  }

  delete(id) {
    const index = this.users.findIndex(item => item.id == id);
    if (index === -1) {
      throw new Error('User Not Found');
    }
    this.users.splice(index, 1);
    return { id };
  }
}

module.exports = UsersService;
