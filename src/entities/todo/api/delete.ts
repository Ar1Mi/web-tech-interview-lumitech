import { api } from 'shared/lib';

export const deleteTodo = async (todoId: number): Promise<string> => {
    await api.delete(`/todos/${todoId}`);
    return 'Todo was deleted';
};
