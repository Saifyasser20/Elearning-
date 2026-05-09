import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5284/api',
  withCredentials: true, // send the JWT cookie automatically with every request
});

// Handle 401 globally — cookie is invalid/expired, send user to login
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('isLoggedIn');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const login = (data) => API.post('/users/login', data);
export const logout = () => API.post('/users/logout');
export const register = (data) => API.post('/users', data);
export const getCourses = () => API.get('/courses');
export const getCourseById = (id) => API.get(`/courses/${id}`);
export const createCourse = (data) => API.post('/courses', data);
export const enroll = (data) => API.post('/enrollments', data);
