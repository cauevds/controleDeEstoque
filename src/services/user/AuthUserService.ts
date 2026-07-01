import { compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import PrismaClient from "../../prisma/index.js";
import { type AuthRequest } from "../../models/interfaces/user/auth/authRequest.js";

class AuthUserService {

    async execute({ email, password }: AuthRequest) {
        try {

            if (!email)
                throw new Error("Email is required");


            if (!password)
                throw new Error("Password is required");


            const user = await PrismaClient.user.findFirst({
                where: {
                    email: email,
                },
            });

            if (!user)
                throw new Error("User not found");

            //Verifica se senha correta
            const passwordMatch = await compare(password, user?.password);

            if (!passwordMatch)
                throw new Error("Invalid password");

            //Gerar token JWT
            const token = jwt.sign(
                {
                    name: user?.name,
                    email: user?.email,
                },
                process.env.JWT_SECRET as string ?? "default_secret",
                {
                    subject: user?.id.toString(),
                    expiresIn: "1d"
                },
            );
            return {
                user: {
                    id: user?.id,
                    name: user?.name,
                    email: user?.email,
                    token,
                },
                
            };
                }
         catch(error) {
                    throw new Error(error instanceof Error ? error.message : "Error authenticating user");
                }
            }
        }
export { AuthUserService }
