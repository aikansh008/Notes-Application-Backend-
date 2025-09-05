const users = [];

export const UserRepo = {
  async findByEmail(email) {
    return users.find(u => u.email === email) || null;
  },
  async create(user) {
    users.push(user);
    return user;
  },
};
