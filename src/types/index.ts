export type TaskCategory = 'Work' | 'Personal' | 'Urgent' | 'Important';

export const TASK_CATEGORIES: readonly TaskCategory[] = [
  'Work',
  'Personal',
  'Urgent',
  'Important',
];

export interface ITask {
  title: string;
  description?: string;
  dueDate?: Date | null;
  category: TaskCategory;
  completed: boolean;
  userId: string;
  deletedAt?: Date | null;
}