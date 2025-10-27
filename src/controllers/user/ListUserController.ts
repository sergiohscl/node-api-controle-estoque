import { Request, Response } from "express";
import { ListUsersService } from "../../services/user/ListUserService";


class ListUsersController {
  async handle(req: Request, res: Response) {
    try {
      const service = new ListUsersService();
      const users = await service.execute();

      if (users.length === 0) {
        return res.status(204).send();
      }

      return res.status(200).json(users);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar usuários." });
    }
  }
}

export { ListUsersController };
