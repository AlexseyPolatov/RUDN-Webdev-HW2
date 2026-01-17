import { Paper, Typography, Box } from '@mui/material';
import { Task } from '../../types/task';
import { TaskStatus, STATUS_NAMES } from '../../types/task';
import { TaskCard } from '../TaskCard/TaskCard';

type Props = {
  status: number;
  items: Task[];
};

export const Column = ({ status, items }: Props) => {
  let borderColor = '#A8E6CF';
  let bgColor = '#f9f9f9';
  
  if (status === TaskStatus.Todo) {
    borderColor = '#A8E6CF';
    bgColor = '#f9f9f9';
  } else if (status === TaskStatus.Progress) {
    borderColor = '#FFB347';
    bgColor = '#fff9f0';
  } else if (status === TaskStatus.Done) {
    borderColor = '#95E1D3';
    bgColor = '#f0f9f7';
  }

  return (
    <Paper 
      elevation={2}
      sx={{ 
        p: 3, 
        minHeight: '60vh',
        border: `2px dashed ${borderColor}`,
        backgroundColor: bgColor,
        borderRadius: 2
      }}
    >
      <Box sx={{ mb: 2, pb: 1, borderBottom: `2px solid ${borderColor}` }}>
        <Typography variant="h6" sx={{ color: borderColor, fontWeight: 'bold' }}>
          {STATUS_NAMES[status]}
        </Typography>
      </Box>

      {items.length === 0 && (
        <Typography color="text.secondary" align="center" sx={{ mt: 5 }}>
          Нет задач
        </Typography>
      )}

      {items.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </Paper>
  );
};
