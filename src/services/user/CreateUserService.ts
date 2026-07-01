import PrismaClient from "../../prisma/index.js";
import { hash } from "bcryptjs";
import { type UserRequest } from "../../models/interfaces/user/UserRequest.js";

class CreateUserService {
  async execute({ name, email, password }: UserRequest) {
    try {
      if (!email) {
        throw new Error("Email is required");
      }

      const userAlreadyExists = await PrismaClient.user.findFirst({
        where: {
          email,
        },
      });

      if (userAlreadyExists) {
        throw new Error("User already exists");
      }

      const passwordHash = await hash(password, 8);

      const user = await PrismaClient.user.create({
        data: {
          name,
          email,
          password: passwordHash,
        },
        select: {
          id: true,
          name: true,
          email: true,
        },
      });

      return user;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Error creating user");
    }
  }
}

export { CreateUserService }