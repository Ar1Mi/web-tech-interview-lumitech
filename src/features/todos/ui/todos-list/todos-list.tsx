'use client';

/* eslint-disable no-magic-numbers */
import { FC } from 'react';

import { useGetTodos } from 'entities';
// eslint-disable-next-line no-restricted-imports
import { ITodo } from 'entities/todo/types/responses';
import { AnimatePresence, motion } from 'framer-motion';

import { CategoryFilter, StatusFilter } from '../filter-bar';
import { Todo } from '../todo';

interface TodosListProps {
  statusFilter: StatusFilter;
  categoryFilter: CategoryFilter;
}

export const TodosList: FC<TodosListProps> = ({
  statusFilter,
  categoryFilter,
}) => {
  const { data, isLoading, isError } = useGetTodos({
    _page: 1,
    _limit: 10,
  });

  if (isLoading) {
    return <p className="text-white/50">Loading tasks...</p>;
  }

  if (isError) {
    return <p className="text-red-400">Failed to load tasks</p>;
  }

  if (!data || data.todos.length === 0) {
    return (
      <div className="rounded-2xl border border-violet-500/20 bg-white/5 p-8 text-center text-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[20px]">
        No tasks found. Begin your journey by adding one above.
      </div>
    );
  }

  const filteredTodos = data.todos.filter((todo: ITodo) => {
    if (statusFilter === 'Active' && todo.completed) {
      return false;
    }
    if (statusFilter === 'Completed' && !todo.completed) {
      return false;
    }
    if (categoryFilter !== 'All' && todo.category !== categoryFilter) {
      return false;
    }

    return true;
  });

  return (
    <motion.div
      layout
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-2xl border border-violet-500/20 bg-white/5 pb-2 pt-2 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[20px]"
    >
      <ul className="flex flex-col">
        {filteredTodos.map((todo: ITodo, index: number) => (
          <Todo key={todo.id} todo={todo} index={index} />
        ))}

        <AnimatePresence mode="popLayout">
          {filteredTodos.length === 0 && (
            <motion.div
              layout
              key="empty"
              initial={{ opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 text-center text-white/50"
            >
              No tasks match your filters.
            </motion.div>
          )}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
};
