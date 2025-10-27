import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import "express-async-errors";
import swaggerUi from 'swagger-ui-express';
import path from "path";
import swaggerDocumet from "../swagger.json";
import { router } from './routes';

const app = express();
const port = 3333;
app.use(express.json());
app.use(cors());
app.use('/v1', router);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocumet));
app.use('/files', express.static(path.resolve(__dirname, "..", "tmp")));

app.use((err: Error, request: Request, response: Response, next: NextFunction) => {
    if (err instanceof Error) {
        return response.status(400).json({
            error: err.message,
        });
    }
    return response.status(500).json({
        status: 'error',
        message: 'Internal server error.' 
    })
});

app.use((req: Request, res: Response) => {
  return res.status(404).json({
    error: 'Rota não encontrada'
  });
});

app.get('.terms', (req: Request, res: Response) => {
  return res.json({
    message: 'Termos de uso'
  });
});

app.listen(port, () =>{
    console.log("Servidor rodando na porta 3333 - Projeto Controle de Estoque")
});