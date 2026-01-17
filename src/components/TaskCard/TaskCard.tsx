import { Card, CardContent, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Task } from '../../types/task';

type Props = {
  task: Task;
};

export const TaskCard = ({ task }: Props) => {
  const navigate = useNavigate();

  const icons = ['🐱', '😺', '😼', '😻'];
  const icon = icons[task.id % icons.length];

  return (
    <Card
      elevation={1}
      sx={{ 
        mb: 2, 
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-2px)'
        }
      }}
      onClick={() => navigate(`/task/${task.id}`)}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography color="primary" fontWeight="bold">#{task.id}</Typography>
          <Typography variant="h5">{icon}</Typography>
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 500 }}>{task.title}</Typography>
      </CardContent>
    </Card>
  );
};
