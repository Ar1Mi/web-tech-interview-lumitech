'use client';

/* eslint-disable no-magic-numbers */
import { FC } from 'react';

import { ITodo, useDeleteTodo, useUpdateTodo } from 'entities';
import { motion } from 'framer-motion';
import { Check, Trash2 } from 'lucide-react';

import { cn } from 'shared/lib';

interface IProps {
  todo: ITodo;
  index?: number;
  onDelete?: (id: number) => void;
}

/* ── animation variants ──────────────────────────────── */

const itemVariants = {
  initial: { opacity: 0, x: -40 },
  animate: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: index * 0.06,
    },
  }),
};

const textVariants = {
  initial: {
    opacity: 0,
    filter: 'blur(8px)',
    clipPath: 'inset(0 100% 0 0)',
  },
  animate: (index: number) => ({
    opacity: 1,
    filter: 'blur(0px)',
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: index * 0.06 + 0.15,
    },
  }),
};

/* ── component ───────────────────────────────────────── */

export const Todo: FC<IProps> = ({ todo, index = 0, onDelete }) => {
  const { mutate: updateTodo, isPending: isUpdating } = useUpdateTodo();
  const { mutate: deleteTodo, isPending: isDeleting } = useDeleteTodo();
  const isPending = isUpdating || isDeleting;

  const handleToggleCompletion = () => {
    updateTodo({ todoId: todo.id.toString(), completed: !todo.completed });
  };

  const getPriorityColor = () => {
    switch (todo.priority) {
      case 'HIGH':
        return 'bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.8)]';

      case 'MEDIUM':
        return 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]';

      case 'LOW':
        break;

      default:
        return 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]';
    }
  };

  return (
    <motion.li
      layout
      variants={itemVariants}
      initial="initial"
      animate="animate"
      custom={index}
      className={cn(
        'group flex items-center justify-between gap-4 border-b border-violet-500/10 px-4 py-4 transition-colors duration-300 last:border-0 hover:bg-violet-500/5',
        isPending && 'cursor-progress opacity-70',
      )}
    >
      <div className="flex flex-1 items-center gap-4">
        {/* Priority dot */}
        <div className={cn('h-1.5 w-1.5 rounded-full', getPriorityColor())} />

        {/* Custom Checkbox */}
        <button
          type="button"
          onClick={handleToggleCompletion}
          disabled={isPending}
          className={cn(
            'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border transition-all duration-300',
            todo.completed
              ? 'border-transparent bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_0_10px_rgba(124,58,237,0.4)]'
              : 'border-violet-500/40 bg-transparent hover:border-violet-400',
          )}
        >
          {todo.completed && (
            <Check size={12} className="text-white" strokeWidth={3} />
          )}
        </button>

        {/* Task Title — animated text reveal with blur */}
        <motion.span
          variants={textVariants}
          initial="initial"
          animate="animate"
          custom={index}
          className={cn(
            'flex-1 text-[0.875rem]',
            todo.completed ? 'text-white/25 line-through' : 'text-white/85',
          )}
        >
          {todo.title}
        </motion.span>
      </div>

      <div className="flex items-center gap-3">
        {/* Category Badge */}
        {todo.category && (
          <span className="rounded bg-violet-600/15 px-2 py-0.5 text-[0.7rem] font-medium text-violet-400">
            {todo.category}
          </span>
        )}

        {/* Delete Button (hover only) */}
        <button
          type="button"
          aria-label="Delete"
          onClick={() => {
            deleteTodo(todo.id);
            onDelete?.(todo.id);
          }}
          disabled={isPending}
          className="text-red-400 opacity-0 transition-opacity duration-300 hover:text-red-300 group-hover:opacity-100"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.li>
  );
};
