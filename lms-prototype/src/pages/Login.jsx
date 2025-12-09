import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { GraduationCap, BookOpen } from 'lucide-react';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = (role) => {
        // In a real app, this would handle auth.
        // Here we just navigate to the respective dashboard.
        if (role === 'teacher') {
            navigate('/teacher');
        } else {
            navigate('/student');
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h1 className="app-title">LMS Portal</h1>
                <p className="app-subtitle">Welcome to the future of learning.</p>

                <div className="role-selection">
                    <Card className="role-card" onClick={() => handleLogin('teacher')}>
                        <div className="icon-wrapper">
                            <BookOpen size={48} />
                        </div>
                        <h2>Teacher</h2>
                        <p>Manage classes, create assignments, and grade with AI.</p>
                        <Button variant="primary">Login as Teacher</Button>
                    </Card>

                    <Card className="role-card" onClick={() => handleLogin('student')}>
                        <div className="icon-wrapper">
                            <GraduationCap size={48} />
                        </div>
                        <h2>Student</h2>
                        <p>Access courses, complete assignments, and get AI help.</p>
                        <Button variant="glass">Login as Student</Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Login;
