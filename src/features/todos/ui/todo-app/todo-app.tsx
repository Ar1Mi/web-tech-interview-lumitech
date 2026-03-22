'use client';

import { FC, useState } from 'react';
import { useGetTodos, useDeleteTodo } from 'entities';
import { ITodo } from 'entities/todo/types/responses';
import { BackgroundLayer } from '../background-layer';
import { TodoHeader } from '../todo-header';
import { InputCard } from '../input-card';
import { FilterBar, StatusFilter, CategoryFilter } from '../filter-bar';
import { TodosList } from '../todos-list';
import { Footer } from '../footer';

export const TodoApp: FC = () => {
    const [status, setStatus] = useState<StatusFilter>('All');
    const [category, setCategory] = useState<CategoryFilter>('All');

    const { data } = useGetTodos({ _page: 1, _limit: 10 });
    const { mutate: deleteTodo } = useDeleteTodo();
    const todos = data?.todos || [];
    const completedCount = todos.filter((t: ITodo) => t.completed).length;

    const handleClearCompleted = () => {
        const completedTodos = todos.filter((t: ITodo) => t.completed);
        completedTodos.forEach((t: ITodo) => deleteTodo(t.id));
    };

    return (
        <div className="relative min-h-screen font-sans text-white">
            <BackgroundLayer />
            <div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-10">
                <div className="w-full max-w-3xl">
                    <TodoHeader completed={completedCount} total={todos.length} />
                    <InputCard />
                    <FilterBar
                        status={status}
                        category={category}
                        onStatusChange={setStatus}
                        onCategoryChange={setCategory}
                    />
                    <TodosList statusFilter={status} categoryFilter={category} />
                    <Footer onClearCompleted={handleClearCompleted} />
                </div>
            </div>
        </div>
    );
};
