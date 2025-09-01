import axios from 'axios';
import type { Course } from '../types/index';

export async function getCourses(): Promise<Course[]> {
  const response = await axios.get<Course[]>('/api/courses');
  return response.data;
}
