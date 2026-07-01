import { type Request, type Response } from "express";
import { DetailUserService } from "../../services/user/DetailUserService.js";   

class DetailUserController {

    async handle(req: Request, res: Response) {
        try {

            const user_id = req.user_id;
            const service = new DetailUserService();
            const user = await service.execute(user_id);
            return res.json(user);

        } catch (error) {
            return res.status(400).json({ error: error instanceof Error ? error.message : "Error fetching user details" });
        }
    }
}

export { DetailUserController }