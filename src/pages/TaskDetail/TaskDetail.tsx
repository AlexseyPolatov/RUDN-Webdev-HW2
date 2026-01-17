import { useParams, useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Box, Button, Divider, Chip } from '@mui/material';
import { Delete, ArrowBack } from '@mui/icons-material';
import { useTaskById, useTasks } from '../../hooks/useTasks';
import { TaskStatus, STATUS_NAMES } from '../../types/task';

export const TaskDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const task = useTaskById(Number(id));
  const { updateStatus, remove } = useTasks();

  if (!task) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h5" color="error">
          Задача не найдена
        </Typography>
      </Container>
    );
  }

  const onStatusChange = (newStatus: number) => {
    updateStatus({ id: task.id, status: newStatus });
  };

  const onDelete = () => {
    if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
      remove(task.id);
      navigate('/board');
    }
  };

  const getColor = (status: number) => {
    if (status === TaskStatus.Todo) return 'info';
    if (status === TaskStatus.Progress) return 'warning';
    if (status === TaskStatus.Done) return 'success';
    return 'default';
  };

  const allStatuses = [TaskStatus.Todo, TaskStatus.Progress, TaskStatus.Done];
  const availableStatuses = allStatuses.filter(s => s !== task.status);

  const icons = ['🐱', '😺', '😼', '😻'];
  const icon = icons[task.id % icons.length];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/board')}
        sx={{ mb: 3 }}
      >
        Назад к доске
      </Button>

      <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h3">{icon}</Typography>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
              Задача #{task.id}
            </Typography>
          </Box>
          <Chip
            label={STATUS_NAMES[task.status]}
            color={getColor(task.status)}
            size="medium"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Название
          </Typography>
          <Typography variant="h6" sx={{ mb: 2 }}>
            {task.title}
          </Typography>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Описание
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {task.description || 'Описание отсутствует'}
          </Typography>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Дата создания
          </Typography>
          <Typography variant="body1">
            {task.createdAt.toLocaleString('ru-RU', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            Изменить статус:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {availableStatuses.map(status => (
              <Button
                key={status}
                variant="outlined"
                onClick={() => onStatusChange(status)}
                sx={{ textTransform: 'none' }}
              >
                {STATUS_NAMES[status]}
              </Button>
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Button
          variant="contained"
          color="error"
          startIcon={<Delete />}
          onClick={onDelete}
          fullWidth
        >
          Удалить задачу
        </Button>
      </Paper>
    </Container>
  );
};
