import bcrypt from "bcrypt";

export const hashPassword = (password) => bcrypt.hash(password, 10);

export const comparePassword = (pass, hashed) =>
  bcrypt.compare(pass, hashed);
