import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import AILessonPlanner from './pages/AILessonPlanner';
import AITutor from './pages/AITutor';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/ai-planner" element={<AILessonPlanner />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/ai-tutor" element={<AITutor />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
