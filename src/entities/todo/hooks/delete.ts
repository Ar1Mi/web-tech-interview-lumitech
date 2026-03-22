import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteTodo } from '../api/delete';
import { QueryKeys } from 'shared/constants';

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
