import type { Course } from '../../types';
import React, { useState } from 'react';
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Dialog,
  DialogContent,
  Typography,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store';
import { buyCourse } from '../../store/coursesSlice.ts';

interface CoursesListItemProps {
  course: Course;
}

const CoursesListItem: React.FC<CoursesListItemProps> = ({ course }) => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleBuy = () => {
    dispatch(buyCourse(course.id));
  };

  return (
    <>
      <Card>
        <CardActionArea onClick={handleOpen}>
          <CardContent>
            <Typography variant="h6">{course.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {course.description}
            </Typography>
            <Typography variant="subtitle1" color="primary">
              ${course.price.toFixed(2)}
            </Typography>
          </CardContent>
        </CardActionArea>

        <CardActions>
          <Button
            variant={course.bought ? 'contained' : 'outlined'}
            color="success"
            fullWidth
            onClick={handleBuy}
            disabled={course.bought}
          >
            {course.bought ? 'Bought' : 'Buy'}
          </Button>
        </CardActions>
      </Card>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogContent>
          <video width="100%" controls autoPlay>
            <source src={course.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CoursesListItem;
