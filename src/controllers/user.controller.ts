import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  async createUser(req: Request, res: Response) {
    const { name, email, password } = req.body;
    const user = await userService.createUser(name, email, password);
    res.status(201).json(user);
  }

  async getUser(req: Request, res: Response) {
    const { email } = req.params;
    const user = await userService.getUserByEmail(email);
    res.status(200).json(user);
  }
}
