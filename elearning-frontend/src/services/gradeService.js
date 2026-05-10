import API from './api';

export const gradeService = {
  updateGrade: (enrollmentId, data) => API.put(`/enrollments/${enrollmentId}/grade`, data),
};
