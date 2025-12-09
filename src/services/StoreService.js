import { sequelize } from "../config/db.js";

export class StoreService {
  async createStore(storeData) {
    const Store = sequelize.models.Store;
    const created = await Store.create({
      name: storeData.name,
      email: storeData.email || null,
      address: storeData.address || null,
      ownerId: storeData.ownerId,
    });
    return created;
  }

  async getStoreById(storeId) {
    const { Store, Rating, User } = sequelize.models;
    const store = await Store.findByPk(storeId, {
      include: [
        { model: Rating, as: 'ratings' },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
    });
    return store;
  }

  async getAllStores() {
    const { Store, Rating, User } = sequelize.models;
    const stores = await Store.findAll({
      include: [
        { model: Rating, as: 'ratings' },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
      order: [['createdAt', 'DESC']],
    });

    // Attach average rating for convenience
    const result = stores.map((s) => {
      const plain = s.toJSON();
      const ratings = plain.ratings || [];
      const avg = ratings.length
        ? ratings.reduce((sum, r) => sum + (r.rating || 0), 0) / ratings.length
        : null;
      plain.averageRating = avg;
      return plain;
    });

    return result;
  }

  async updateStore(storeId, storeData) {
    const Store = sequelize.models.Store;
    const store = await Store.findByPk(storeId);
    if (!store) return null;
    await store.update(storeData);
    return store;
  }

  async deleteStore(storeId) {
    const Store = sequelize.models.Store;
    const store = await Store.findByPk(storeId);
    if (!store) return false;
    await store.destroy();
    return true;
  }

  async getStoresByOwner(ownerId) {
    const Store = sequelize.models.Store;
    return Store.findAll({ where: { ownerId } });
  }

  async getStoreRating(storeId) {
    const { Rating } = sequelize.models;
    const ratings = await Rating.findAll({ where: { storeId } });
    if (!ratings.length) return null;
    const avg = ratings.reduce((s, r) => s + (r.rating || 0), 0) / ratings.length;
    return avg;
  }
}

export default new StoreService();
