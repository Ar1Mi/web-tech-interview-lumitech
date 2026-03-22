import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QueryKeys } from 'shared/constants';

import { deleteTodo } from '../api/delete';

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.GET_TODOS],
      });
    },
    onError(error) {
      console.error(error);
    },
    mutationFn: (todoId: number) => deleteTodo(todoId),
  });
};
