import { Request, Response } from 'express';
import * as todoServices from '@/services/todo.service';

export const getTodos = (req: Request, res: Response): void => {
    const todos = todoServices.getAll();
    res.json(todos);
};

export const createTodo = (req: Request, res: Response): void => {
    const { title } = req.body;

    if (!title || typeof title !== 'string') {
        res.status(400).json({ message: 'Title is required and must be a string!' });
        return;
    }

    const newTodo = todoServices.create(title);
    res.json(newTodo);
};

export const updateTodo = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { title, done } = req.body;

    if (title !== undefined && typeof title !== 'string') {
        res.status(400).json({ message: 'Title must be a string' });
        return;
    }

    if (done !== undefined && typeof done !== 'boolean') {
        res.status(400).json({ message: 'Done must be a boolean' });
        return;
    }

    const update = todoServices.update(id, { title, done });

    if (!update) {
        res.status(404).json({ message: 'Todo not found !!!' });
        return;
    }

    res.json(update);
};

export const remove = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    const remove = todoServices.remove(id);

    if (!remove) {
        res.status(404).json({ message: 'Todo not found!!!' });
        return;
    }

    res.json({ message: `Remove Todo ${id} successed.` });
};
