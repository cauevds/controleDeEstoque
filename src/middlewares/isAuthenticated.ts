import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { Payload } from '../models/interfaces/user/auth/Payload.js';


export function isAuthenticated(req: Request & { user_id?: string }, res: Response, next: NextFunction) {
    //Acessat token JWT do header Authorization
    const authHeader = req.headers.authorization; 

    if (!authHeader) {
        return res.status(401).end();
    }

    const [, token] = authHeader.split(" ");

    try {

        //Valida token JWT
            const { sub } = jwt.verify(token, process.env.JWT_SECRET ?? "default_secret") as Payload
        req.user_id = sub;
        return next();
    }
    catch (error) {        
        return res.send(401).end();
    }
}