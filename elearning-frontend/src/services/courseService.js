import API from './api';

export const courseService = {
  getAll: () => API.get('/courses'),
  getById: (id) => API.get(`/courses/${id}`),
  getInstructorCourses: () => API.get('/courses/instructor'),
  create: (data) => API.post('/courses', data),
};
