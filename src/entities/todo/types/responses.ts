export type TodoPriority = 'LOW' | 'MEDIUM' | 'HIGH';
export type TodoCategory = 'WORK' | 'PERSONAL' | 'IDEAS' | 'HEALTH';

export interface ITodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
  priority?: TodoPriority;
  category?: TodoCategory;
}
