// Rating Controller
// Handle rating endpoints

import RatingService from '../services/RatingService.js';

export class RatingController {
  async createRating(req, res) {
    try {
      const rating = await RatingService.createRating(req.body);
      res.status(201).json(rating);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getRating(req, res) {
    try {
      const rating = await RatingService.getRatingById(req.params.id);
      if (!rating) return res.status(404).json({ error: 'Rating not found' });
      res.status(200).json(rating);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getRatingsByStore(req, res) {
    try {
      const ratings = await RatingService.getRatingsByStore(req.params.storeId);
      res.status(200).json(ratings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateRating(req, res) {
    try {
      const rating = await RatingService.updateRating(req.params.id, req.body);
      if (!rating) return res.status(404).json({ error: 'Rating not found' });
      res.status(200).json(rating);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteRating(req, res) {
    try {
      const deleted = await RatingService.deleteRating(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Rating not found' });
      res.status(200).json({ message: 'Rating deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new RatingController();
