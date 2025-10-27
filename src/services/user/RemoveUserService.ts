import { RemoveUserRequest } from "../../models/interfaces/user/RemoveUserRequest";
import prismaClient from "../../prisma";

class RemoveUserService {
  async execute({ user_id }: RemoveUserRequest) {
    if (!user_id) {
      throw new Error("ID do usuário não informado");
    }

    const userExists = await prismaClient.user.findUnique({
      where: { id: user_id }
    });

    if (!userExists) {
      throw new Error("Usuário não encontrado");
    }

    await prismaClient.user.delete({
      where: { id: user_id }
    });

    return;
  }
}

export { RemoveUserService }