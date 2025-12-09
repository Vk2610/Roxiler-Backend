import { AuthService } from "../services/AuthService.js";

export const AuthController = {
  register: async (req, res) => {
    try {
      const { role } = req.body;
      const token = await AuthService.register(req.body, role);
      res.json({ token });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const token = await AuthService.login(email, password);
      res.json({ token });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
};
