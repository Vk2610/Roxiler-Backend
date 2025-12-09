import { sequelize } from "../config/db.js";

export class RatingService {
  async createRating(ratingData) {
    const { Rating } = sequelize.models;
    const created = await Rating.create({
      userId: ratingData.userId,
      storeId: ratingData.storeId,
      rating: ratingData.rating,
      comment: ratingData.comment || null,
    });
    return created;
  }

  async getRatingById(ratingId) {
    const { Rating, User } = sequelize.models;
    return Rating.findByPk(ratingId, {
      include: { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
    });
  }

  async getRatingsByStore(storeId) {
    const { Rating, User } = sequelize.models;
    return Rating.findAll({
      where: { storeId },
      include: { model: User, as: 'user', attributes: ['id', 'name'] },
      order: [['createdAt', 'DESC']],
    });
  }

  async getRatingsByUser(userId) {
    const { Rating, Store } = sequelize.models;
    return Rating.findAll({
      where: { userId },
      include: { model: Store, as: 'store', attributes: ['id', 'name'] },
      order: [['createdAt', 'DESC']],
    });
  }

  async updateRating(ratingId, ratingData) {
    const { Rating } = sequelize.models;
    const rating = await Rating.findByPk(ratingId);
    if (!rating) return null;
    await rating.update(ratingData);
    return rating;
  }

  async deleteRating(ratingId) {
    const { Rating } = sequelize.models;
    const rating = await Rating.findByPk(ratingId);
    if (!rating) return false;
    await rating.destroy();
    return true;
  }

  async getAverageRating(storeId) {
    const { Rating } = sequelize.models;
    const ratings = await Rating.findAll({ where: { storeId } });
    if (!ratings.length) return null;
    const avg = ratings.reduce((s, r) => s + (r.rating || 0), 0) / ratings.length;
    return avg;
  }
}

export default new RatingService();
