import {type Request, type Response} from "express";
import { AuthUserService } from "../../services/user/AuthUserService.js";
import { type AuthRequest } from "../../models/interfaces/user/auth/authRequest.js"; 

class AuthUserController {

    async handle(req: Request, res: Response){
        const { email, password }: AuthRequest = req.body; //Descontroi objeto do body da requisição
        const authUserService = new AuthUserService();

        try {   
            const authData = await authUserService.execute({
                email,
                password
            });
            return res.json(authData);

        } catch (error) {
            return res.status(400).json({ error: "Erro ao autenticar usuário"});
        }


      }

}

export { AuthUserController }