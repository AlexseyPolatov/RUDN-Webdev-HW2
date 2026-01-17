export const TaskStatus = {
  Todo: 0,
  Progress: 1,
  Done: 2,
};

export interface Task {
  id: number;
  title: string;
  description?: string;
  createdAt: Date;
  status: number;
}

export interface TaskForm {
  title: string;
  description?: string;
}

export interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export const STATUS_NAMES: { [key: number]: string } = {
  0: 'К выполнению',
  1: 'В работе',
  2: 'Выполнено',
};
