import { sequelize } from "../config/db.js";

export class UserService {
  async getUserById(userId) {
    const { User, Store, Rating } = sequelize.models;
    return User.findByPk(userId, {
      include: [{ model: Store, as: 'stores' }, { model: Rating, as: 'ratings' }],
    });
  }

  async updateUser(userId, userData) {
    const { User } = sequelize.models;
    const user = await User.findByPk(userId);
    if (!user) return null;
    // Don't allow updating password directly via this endpoint for security
    const { password, ...safe } = userData;
    await user.update(safe);
    return user;
  }

  async deleteUser(userId) {
    const { User } = sequelize.models;
    const user = await User.findByPk(userId);
    if (!user) return false;
    await user.destroy();
    return true;
  }

  async getAllUsers() {
    const { User } = sequelize.models;
    return User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']],
    });
  }

  async getUserByEmail(email) {
    const { User } = sequelize.models;
    return User.findOne({ where: { email } });
  }
}

export default new UserService();
