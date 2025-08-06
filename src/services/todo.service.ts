import type { Todo } from '@/models/todo.model';

const todos: Todo[] = [
    { id: 1, title: 'hello', done: false },
    { id: 2, title: 'hello', done: false },
    { id: 3, title: 'hello', done: false },
    { id: 4, title: 'hello', done: false },
];
let nextId = 1;

export const getAll = () => {
    return todos;
};

export const create = (title: string) => {
    const todo: Todo = { id: nextId++, title: title, done: false };
    todos.push(todo);
    return todo;
};

export const update = (id: number, updates: Partial<Omit<Todo, 'id'>>): Todo | null => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return null;

    if (typeof updates.done === 'boolean') {
        todo.done = updates.done;
    }

    if (typeof updates.title === 'string') {
        todo.title = updates.title;
    }

    return todo;
};

export const remove = (id: number): boolean => {
    const index = todos.findIndex((t) => (t.id = id));
    if (index === -1) return false;
    todos.splice(index, 1);
    return true;
};
