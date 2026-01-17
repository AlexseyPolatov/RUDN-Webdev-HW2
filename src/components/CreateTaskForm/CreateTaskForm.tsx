import { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { TaskForm } from '../../types/task';

type Props = {
  onSubmit: (data: TaskForm) => void;
};

export const CreateTaskForm = ({ onSubmit }: Props) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Название обязательно');
      return;
    }

    setError('');
    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto', mt: 4, p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Создание задачи
      </Typography>

      <TextField
        fullWidth
        label="Название"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError('');
        }}
        error={!!error}
        helperText={error}
        required
        sx={{ mb: 2, mt: 2 }}
      />

      <TextField
        fullWidth
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={4}
        sx={{ mb: 3 }}
      />

      <Button type="submit" variant="contained" size="large" fullWidth>
        Создать
      </Button>
    </Box>
  );
};
