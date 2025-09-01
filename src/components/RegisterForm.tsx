import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Alert, CircularProgress } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import type { AxiosError } from 'axios';
import { registerSchema } from '../validationSchemas';
import type { RegisterFormData } from '../types/index';
import { useNavigate } from 'react-router-dom';

export const RegisterForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      const response = await axios.post('/api/register', {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      setSuccessMessage(response.data.message);
      reset();
      console.log('Registration successful, switching to login');
      navigate('/signin');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ error: string }>;
        if (axiosError.response?.data?.error) {
          setApiError(axiosError.response.data.error);
        } else {
          setApiError('An error occurred during login. Please try again.');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 400, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Register
      </Typography>

      {apiError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {apiError}
        </Alert>
      )}

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          {...register('name')}
          fullWidth
          label="Name"
          margin="normal"
          error={!!errors.name}
          helperText={errors.name?.message}
          disabled={isLoading}
        />

        <TextField
          {...register('email')}
          fullWidth
          label="Email"
          type="email"
          margin="normal"
          error={!!errors.email}
          helperText={errors.email?.message}
          disabled={isLoading}
        />

        <TextField
          {...register('password')}
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          error={!!errors.password}
          helperText={errors.password?.message}
          disabled={isLoading}
        />

        <TextField
          {...register('confirmPassword')}
          fullWidth
          label="Confirm Password"
          type="password"
          margin="normal"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          disabled={isLoading}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
          disabled={isLoading}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
        </Button>

        <Button fullWidth variant="text" onClick={() => navigate('/signin')} disabled={isLoading}>
          Already have an account? Login
        </Button>
      </Box>
    </Paper>
  );
};
