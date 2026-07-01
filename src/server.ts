import 'dotenv/config';
import express, {type Request, type Response, type NextFunction} from "express";
import "express-async-errors";

import { router } from "./routes.js";


const app = express();
const port = 3333;

app.use(express.json());
app.use(router);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if(err instanceof Error){
        return res.status(400).json({
            error: err.message,
        });
    }

    return res.status(500).json({
        error: "Internal server error"
    });
    
});

app.listen(port,() =>{
    console.log("Server is running on port 3333");
});
