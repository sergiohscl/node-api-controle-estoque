import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";
import { AuthRequest } from "../../models/interfaces/user/auth/AuthRequest";
import prismaClient from "../../prisma";

class AuthUserService {
  async execute({ email, password }: AuthRequest) {
    if (!email) {
      throw new Error("EMAIL_REQUIRED");
    }

    if (!password) {
      throw new Error("PASSWORD_REQUIRED");
    }

    const user = await prismaClient.user.findFirst({
      where: { email }
    });

    if (!user) {
      throw new Error("INVALID_CREDENTIALS");
    }

    const passwordMatch = await compare(password, user.password);

    if (!passwordMatch) {
      throw new Error("INVALID_CREDENTIALS");
    }

    const token = sign(
      { name: user.name, email: user.email },
      process.env.JWT_SECRET as string,
      {
        subject: user.id,
        expiresIn: "30d"
      }
    );

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      token
    };
  }
}

export { AuthUserService }