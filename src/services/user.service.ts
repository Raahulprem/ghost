import { randomUUID } from "crypto";
import User from "../models/user.model";

export class UserService {
  async createUser(name: string, email: string, password: string) {
    return await User.create({
      name: name,
      email: email,
      password: password,
      createdAt: Date.now(), // Changed to camelCase
      updatedAt: Date.now(), // Changed to camelCase
      id: randomUUID(),
    });
  }

  async getUserByEmail(email: string) {
    return await User.findOne({ where: { email } });
  }
}
