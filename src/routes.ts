import { Router, type Request, type Response } from 'express';
import { CreateUserController } from './controllers/user/CreateUserController.js';
import { AuthUserController } from './controllers/user/AuthUserController.js';
import { isAuthenticated } from './middlewares/isAuthenticated.js';
import { DetailUserController } from './controllers/user/DetailUserController.js';

const router = Router();

router.get("/test", (request: Request, response: Response) => { 
    return response.json({ message: "Hello World!" });
});

//User routes
router.post('/user', new CreateUserController().handle);

//Rota de autenticação de usuário
router.post('/session', new AuthUserController().handle);

//Detail user route
router.get('/me', isAuthenticated, new DetailUserController().handle);

//Products routes


//Items routes

export { router };