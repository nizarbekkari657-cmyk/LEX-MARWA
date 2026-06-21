import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import CourseDetailPage from './pages/CourseDetailPage.jsx';
import LessonDetailPage from './pages/LessonDetailPage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/course/:courseId" element={<CourseDetailPage />} />
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4 font-serif text-primary">404 - Page not found</h1>
                <a href="/" className="text-secondary font-bold hover:underline">Back to home</a>
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;