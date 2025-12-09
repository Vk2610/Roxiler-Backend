// Store Controller
// Handle store endpoints

import StoreService from '../services/StoreService.js';

export class StoreController {
  async createStore(req, res) {
    try {
      const store = await StoreService.createStore(req.body);
      res.status(201).json(store);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getStore(req, res) {
    try {
      const store = await StoreService.getStoreById(req.params.id);
      res.status(200).json(store);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAllStores(req, res) {
    try {
      const stores = await StoreService.getAllStores();
      res.status(200).json(stores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateStore(req, res) {
    try {
      const store = await StoreService.updateStore(req.params.id, req.body);
      res.status(200).json(store);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteStore(req, res) {
    try {
      await StoreService.deleteStore(req.params.id);
      res.status(200).json({ message: 'Store deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new StoreController();
