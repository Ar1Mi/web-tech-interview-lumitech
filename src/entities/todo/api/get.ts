import { api } from 'shared/lib';

import { IGetTodosParams, ITodo } from '../types';

export const getTodo = async (
  todoId: string,
  signal?: AbortSignal,
): Promise<ITodo> => {
  const response = await api.get(`/todos/${todoId}`, {
    signal,
  });

  return response.data.data.todo;
};

export const getTodos = async (
  params: IGetTodosParams,
  signal?: AbortSignal,
): Promise<{ todos: ITodo[]; nextPage: number | null }> => {
  try {
    const response = await api.get('/todos', {
      signal,
      // Our local backend doesn't support pagination currently, so it just returns all tasks.
    });

    return { todos: response.data.data.todos, nextPage: null };
  } catch (error) {
    console.error('DEBUG FETCH ERROR:', error);
    throw error;
  }
};
