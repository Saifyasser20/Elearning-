import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoursesPage from './pages/CoursesPage';
import CreateCoursePage from './pages/CreateCoursePage';
import CourseDetailsPage from './pages/CourseDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ padding: '32px 24px', maxWidth: '900px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/new" element={<CreateCoursePage />} />
          <Route path="/courses/:id" element={<CourseDetailsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
