import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Course } from '../types';
import type { RootState } from './index.ts';

interface CoursesState {
  items: Course[];
}

const initialState: CoursesState = {
  items: [],
};

export const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setCourses: (state: CoursesState, action: PayloadAction<Course[]>) => {
      state.items = action.payload;
    },
    buyCourse: (state, action: PayloadAction<string>) => {
      const course = state.items.find((c) => c.id === action.payload);
      if (course) {
        course.bought = true;
      }
    },
  },
});

export const selectCourses = ({ courses }: RootState): Course[] => courses.items;

export const { setCourses, buyCourse } = coursesSlice.actions;
export default coursesSlice.reducer;
