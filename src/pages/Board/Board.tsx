import { Container, Box, CircularProgress } from '@mui/material';
import { useTasks } from '../../hooks/useTasks';
import { Column } from '../../components/Column/Column';
import { TaskStatus } from '../../types/task';

export const Board = () => {
  const { list, loading } = useTasks();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          <Column
            status={TaskStatus.Todo}
            items={list.filter(t => t.status === TaskStatus.Todo)}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Column
            status={TaskStatus.Progress}
            items={list.filter(t => t.status === TaskStatus.Progress)}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Column
            status={TaskStatus.Done}
            items={list.filter(t => t.status === TaskStatus.Done)}
          />
        </Box>
      </Box>
    </Container>
  );
};
