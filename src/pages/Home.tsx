import { Box, Typography, Container } from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import { useEffect, useCallback } from 'react';
import { getCourses } from '../api/courses';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';
import { setCourses } from '../store/coursesSlice.ts';
import CoursesList from '../components/CoursesList/CoursesList.tsx';

export const Home = () => {
  const { user } = useAuth();
  const dispatch: AppDispatch = useDispatch();

  const fetchCourses = useCallback(async () => {
    try {
      const courses = await getCourses();
      dispatch(setCourses(courses));
    } catch (error) {
      console.error(error);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Hello, {user?.name}! 👋
        </Typography>
        <Typography variant="h5" color="text.secondary">
          What courses would you like to buy today?
        </Typography>
      </Box>

      <CoursesList />
    </Container>
  );
};
