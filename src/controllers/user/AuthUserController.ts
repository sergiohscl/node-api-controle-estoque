import { Request, Response } from "express";
import { AuthRequest } from "../../models/interfaces/user/auth/AuthRequest";
import { AuthUserService } from "../../services/user/AuthUserService";

class AuthUserController {
  async handle(request: Request, response: Response) {
    const { email, password }: AuthRequest = request.body;
    const authUserService = new AuthUserService();

    try {
      const auth = await authUserService.execute({ email, password });
      return response.status(200).json(auth); // Login bem-sucedido
    } catch (error: any) {
      if (error.message === "EMAIL_REQUIRED") {
        return response.status(400).json({ error: "O email é obrigatório." });
      }
      if (error.message === "PASSWORD_REQUIRED") {
        return response.status(400).json({ error: "A senha é obrigatória." });
      }
      if (error.message === "INVALID_CREDENTIALS") {
        return response.status(401).json({ error: "Email ou senha incorretos." });
      }
      console.error(error);
      return response.status(500).json({ error: "Erro interno no servidor." });
    }
  }
}
export { AuthUserController }