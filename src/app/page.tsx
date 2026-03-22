import { Suspense } from 'react';

import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { getTodos, IGetTodosParams } from 'entities';

// eslint-disable-next-line no-restricted-imports
import { TodoApp } from 'features/todos/ui/todo-app';
import { QueryKeys } from 'shared/constants';
import { makeQueryClient } from 'shared/lib';

const params: IGetTodosParams = {
  _page: 1,
  _limit: 10,
};

export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const queryClient = makeQueryClient();

  await queryClient.prefetchQuery({
    queryKey: [QueryKeys.GET_TODOS, params],
    queryFn: () => getTodos(params),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<div className="min-h-screen bg-[#0a0a0f]" />}>
        <TodoApp />
      </Suspense>
    </HydrationBoundary>
  );
};

export default HomePage;
