import { Request, Response } from "express";
import { DetailUserService } from "../../services/user/DetailUserService";

class DetailUserController {
  async handle(request: Request, response: Response) {
    const user_id = request?.user_id;

    const detailUserService = new DetailUserService();

    try {
      const user = await detailUserService.execute(user_id);
      return response.status(200).json(user);
    } catch (error: any) {
      if (error.message === "Usuário não encontrado") {
        return response.status(404).json({ error: error.message });
      }
      if (error.message === "ID do usuário não informado") {
        return response.status(400).json({ error: error.message });
      }
      return response.status(500).json({ error: "Erro interno no servidor" });
    }
  }
}

export { DetailUserController }