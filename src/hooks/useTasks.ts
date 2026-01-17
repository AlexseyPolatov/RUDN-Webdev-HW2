import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Task, ApiTodo } from '../types/task';
import { mapApiTodo, buildTask } from '../utils/taskMapper';

const URL = 'https://jsonplaceholder.typicode.com/todos';

let storage: Task[] = [];
let idCounter = 50;

const loadTodos = async (): Promise<ApiTodo[]> => {
  const res = await axios.get<ApiTodo[]>(URL);
  return res.data;
};

export const useTasks = () => {
  const client = useQueryClient();

  const apiQuery = useQuery({
    queryKey: ['api-todos'],
    queryFn: loadTodos,
  });

  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: () => {
      if (storage.length === 0 && apiQuery.data) {
        storage = apiQuery.data.map(mapApiTodo);
      }
      return storage;
    },
    enabled: !!apiQuery.data || storage.length > 0,
  });

  const addTask = useMutation({
    mutationFn: async (data: { title: string; description?: string }) => {
      const task = buildTask(data, idCounter);
      idCounter += 1;
      storage = [...storage, task];
      return task;
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const changeStatus = useMutation({
    mutationFn: async (payload: { id: number; status: number }) => {
      storage = storage.map(t =>
        t.id === payload.id ? { ...t, status: payload.status } : t
      );
      return payload;
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const deleteTask = useMutation({
    mutationFn: async (id: number) => {
      storage = storage.filter(t => t.id !== id);
      return id;
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    list: tasksQuery.data ?? [],
    loading: apiQuery.isLoading || tasksQuery.isLoading,
    create: addTask.mutate,
    updateStatus: changeStatus.mutate,
    remove: deleteTask.mutate,
  };
};

export const useTaskById = (id: number) => {
  const { list } = useTasks();
  return list.find(t => t.id === id);
};
