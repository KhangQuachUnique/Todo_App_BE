import express, { Response, Request } from 'express';
import todoRouter from '@/routes/todo.routes';

const app = express();
const PORT = 8081;

app.use(express.json());
app.use('/api/todo', todoRouter);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
