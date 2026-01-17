import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Pets } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ mb: 3, backgroundColor: '#FF6B35' }}>
      <Toolbar>
        <Pets sx={{ mr: 2, fontSize: 28 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Доска задач
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            color="inherit"
            onClick={() => navigate('/board')}
            sx={{ 
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            Колонки
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate('/create')}
            sx={{ 
              textTransform: 'none',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)'
              }
            }}
          >
            Создать задачу
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
