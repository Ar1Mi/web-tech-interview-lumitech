import {
  defaultShouldDehydrateQuery,
  QueryClient,
} from '@tanstack/react-query';

const SECOND = 1000;
const MINUTE = 60 * SECOND;

export const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1 * MINUTE,
        retry: false,
      },
      dehydrate: {
        shouldDehydrateQuery: query =>
          defaultShouldDehydrateQuery(query) ||
          query.state?.status === 'pending',
      },
    },
  });
};
