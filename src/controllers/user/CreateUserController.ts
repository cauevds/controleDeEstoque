import { type Request, type Response } from "express";
import { CreateUserService } from "../../services/user/CreateUserService.js";
import { type UserRequest } from "../../models/interfaces/user/UserRequest.js";

class CreateUserController {

    async handle(req: Request, res: Response){

        const {name, email, password}: UserRequest = req.body;//Desestruturando os dados do corpo da requisição
        const createUserService = new CreateUserService();

        try {
            const user = await createUserService.execute({
                name,
                email,
                password
            });

            return res.json(user);

        } catch (error) {
            return res.status(400).json({ error: "Erro ao criar usuário"});
        }

    }
}

export {CreateUserController}