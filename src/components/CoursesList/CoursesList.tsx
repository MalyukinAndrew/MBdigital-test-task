import { Container, Typography, Grid } from '@mui/material';
import CoursesListItem from './CoursesListItem.tsx';
import { useSelector } from 'react-redux';
import { selectCourses } from '../../store/coursesSlice.ts';

function CoursesList() {
  const courses = useSelector(selectCourses);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Available Courses
      </Typography>

      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item key={course.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <CoursesListItem course={course} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default CoursesList;
