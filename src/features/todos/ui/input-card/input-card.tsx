'use client';

import { FC } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateTodo } from 'entities';

import { cn } from 'shared/lib';
import { CreateTodoInput, createTodoSchema } from '../../lib';

export const InputCard: FC = () => {
    const { mutate: createTodo, isPending } = useCreateTodo();

    const form = useForm<CreateTodoInput>({
        resolver: zodResolver(createTodoSchema),
        defaultValues: {
            title: '',
            completed: false,
            priority: 'LOW',
            category: 'WORK',
        },
    });

    const { errors } = form.formState;
    const currentTitle = form.watch('title');

    const handleSubmit = (values: CreateTodoInput) => {
        createTodo(
            { id: Date.now(), userId: 1, ...values },
            { onSuccess: () => form.reset() },
        );
    };

    const priorityOptions = ['LOW', 'MEDIUM', 'HIGH'] as const;
    const categoryOptions = ['WORK', 'PERSONAL', 'IDEAS', 'HEALTH'] as const;

    return (
        <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="mb-8 rounded-2xl border border-violet-500/20 bg-white/5 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[20px]"
        >
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <input
                        {...form.register('title')}
                        placeholder="Add a new task..."
                        className={cn(
                            'w-full rounded-xl border border-violet-500/20 bg-white/5 py-3 px-4 text-[0.9rem] text-white/90 outline-none transition-colors placeholder:text-white/30 focus:border-violet-500/50 focus:bg-white/10',
                            errors.title && 'border-red-400 focus:border-red-400'
                        )}
                    />
                    <button
                        type="submit"
                        disabled={isPending}
                        className={cn(
                            'rounded-xl px-6 py-3 font-medium text-white transition-all',
                            currentTitle
                                ? 'bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:brightness-110'
                                : 'bg-white/10 text-white/50 cursor-not-allowed',
                        )}
                    >
                        Add
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-white/40">Priority:</span>
                        {priorityOptions.map((p) => {
                            const isActive = form.watch('priority') === p;
                            const colorMap = {
                                LOW: { active: 'border-emerald-500/50 bg-emerald-600/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]', inactive: 'text-emerald-400/40 hover:text-emerald-400/70' },
                                MEDIUM: { active: 'border-amber-500/50 bg-amber-600/20 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.3)]', inactive: 'text-amber-400/40 hover:text-amber-400/70' },
                                HIGH: { active: 'border-red-500/50 bg-red-600/20 text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.3)]', inactive: 'text-red-400/40 hover:text-red-400/70' },
                            } as const;
                            const colors = colorMap[p];
                            return (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => form.setValue('priority', p)}
                                    className={cn(
                                        'rounded-full border px-3 py-1 transition-colors',
                                        isActive
                                            ? colors.active
                                            : `border-white/10 bg-white/5 ${colors.inactive}`
                                    )}
                                >
                                    {p === 'MEDIUM' ? 'Med' : p.charAt(0) + p.slice(1).toLowerCase()}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2">
                        {categoryOptions.map((c) => {
                            const isActive = form.watch('category') === c;
                            return (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => form.setValue('category', c)}
                                    className={cn(
                                        'rounded-full border px-3 py-1 transition-colors',
                                        isActive
                                            ? 'border-violet-500/50 bg-violet-600/25 text-violet-300 shadow-[0_0_12px_rgba(124,58,237,0.3)]'
                                            : 'border-white/10 bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60'
                                    )}
                                >
                                    {c.charAt(0) + c.slice(1).toLowerCase()}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </form>
    );
};
