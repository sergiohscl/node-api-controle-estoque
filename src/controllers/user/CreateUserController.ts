import { Request, Response } from "express";
import { CreateUserService } from "../../services/user/CreateUserService";
import { UserRequest } from "../../models/interfaces/user/UserRequest";

// class CreateUserController {
//     async handle(request: Request, response: Response) {
//         const {name, email, password}: UserRequest = request.body;
//         const createUserService = new CreateUserService();
//         const user = await createUserService.execute({
//             name, email, password
//         });

//         return response.json(user);
//     }
// }

class CreateUserController {
  async handle(request: Request, response: Response) {
    const { name, email, password }: UserRequest = request.body;
    const createUserService = new CreateUserService();

    try {
      const user = await createUserService.execute({ name, email, password });
      return response.status(201).json(user); // ✅ Created
    } catch (error: any) {
      if (error.message === "Email incorrect") {
        return response.status(400).json({ error: "O email é obrigatório." });
      }
      if (error.message === "Email already exists") {
        return response.status(400).json({ error: "Esse email já está em uso." });
      }

      console.error(error);
      return response.status(500).json({ error: "Erro interno no servidor." });
    }
  }
}

export { CreateUserController }