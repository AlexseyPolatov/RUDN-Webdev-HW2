import { Task, ApiTodo } from '../types/task';
import { TaskStatus } from '../types/task';

export const mapApiTodo = (todo: ApiTodo): Task => {
  return {
    id: todo.id,
    title: todo.title,
    description: undefined,
    createdAt: new Date(),
    status: todo.completed ? TaskStatus.Done : TaskStatus.Todo,
  };
};

export const buildTask = (
  data: { title: string; description?: string },
  id: number
): Task => {
  return {
    id,
    title: data.title,
    description: data.description,
    createdAt: new Date(),
    status: TaskStatus.Todo,
  };
};
