/* eslint-disable newline-per-chained-call */
import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z
    .string({ message: 'Title is required' })
    .min(1, { message: 'Title is required' }),
  completed: z.boolean().default(false),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional().default('LOW'),
  category: z
    .enum(['WORK', 'PERSONAL', 'IDEAS', 'HEALTH'])
    .optional()
    .default('PERSONAL'),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
