import express, { Response, Request } from 'express';
import todoRouter from '@/routes/todo.routes';
import prisma from './prisma';

const app = express();
const PORT = 8081;

app.use(express.json());
app.use('/api/todo', todoRouter);

const startServer = async () => {
    await prisma.$connect();
    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
};

startServer();
