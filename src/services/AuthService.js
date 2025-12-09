import { sequelize } from "../config/db.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { createToken } from "../utils/jwt.js";

export const AuthService = {
  async register(data, role = "user") {
    const User = sequelize.models.User;
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) throw new Error("Email already registered");

    const hashed = await hashPassword(data.password);
    const created = await User.create({
      name: data.name,
      email: data.email,
      password: hashed,
      address: data.address || null,
      role,
    });

    return createToken({ id: created.id, name: created.name, role: created.role });
  },

  async login(email, password) {
    const User = sequelize.models.User;
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error("User not found");

    const valid = await comparePassword(password, user.password);
    if (!valid) throw new Error("Invalid password");

    return createToken({ id: user.id, name: user.name, role: user.role });
  },
};
