import API from './api';

export const enrollmentService = {
  enroll: (courseId) => API.post('/enrollments', { CourseId: courseId }),
  getMyEnrollments: () => API.get('/enrollments/my'),
  getCourseEnrollments: (courseId) => API.get(`/enrollments/course/${courseId}`),
};
