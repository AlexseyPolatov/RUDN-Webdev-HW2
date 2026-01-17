import { useNavigate } from 'react-router-dom';
import { useTasks } from '../../hooks/useTasks';
import { CreateTaskForm } from '../../components/CreateTaskForm/CreateTaskForm';

export const NewTask = () => {
  const { create } = useTasks();
  const navigate = useNavigate();

  return (
    <CreateTaskForm
      onSubmit={(data) => {
        create(data);
        navigate('/board');
      }}
    />
  );
};
