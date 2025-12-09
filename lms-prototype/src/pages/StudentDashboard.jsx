import React from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { Book, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const classes = [
        { id: 1, name: 'Biology 101', teacher: 'Dr. Smith', grade: 'A-', nextClass: '10:00 AM' },
        { id: 2, name: 'Algebra II', teacher: 'Mr. Jones', grade: 'B+', nextClass: '1:00 PM' },
        { id: 3, name: 'World History', teacher: 'Ms. Davis', grade: 'A', nextClass: 'Tomorrow' },
    ];

    const assignments = [
        { id: 1, title: 'Photosynthesis Lab Report', course: 'Biology 101', due: 'Today, 11:59 PM', status: 'urgent' },
        { id: 2, title: 'Quadratic Equations Worksheet', course: 'Algebra II', due: 'Tomorrow', status: 'pending' },
        { id: 3, title: 'Read Chapter 4', course: 'World History', due: 'Wed, Dec 10', status: 'normal' },
    ];

    return (
        <Layout role="student">
            <div className="student-dashboard">
                {/* Welcome Section */}
                <div className="welcome-banner">
                    <h1>Hello, Alex! 👋</h1>
                    <p>You have 2 assignments due soon. Keep up the good work!</p>
                </div>

                <div className="dashboard-content">
                    {/* My Classes */}
                    <section className="classes-section">
                        <div className="section-header">
                            <h2>My Classes</h2>
                            <Button variant="glass" style={{ fontSize: '0.8rem' }}>View All</Button>
                        </div>
                        <div className="classes-grid">
                            {classes.map((cls) => (
                                <Card key={cls.id} className="class-card">
                                    <div className="class-header">
                                        <h3>{cls.name}</h3>
                                        <span className="grade-badge">{cls.grade}</span>
                                    </div>
                                    <p className="teacher-name">{cls.teacher}</p>
                                    <div className="class-footer">
                                        <span className="next-class"><Clock size={14} /> {cls.nextClass}</span>
                                        <Button variant="glass" style={{ padding: '4px 8px' }}><ArrowRight size={16} /></Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* Assignments & Tasks */}
                    <section className="assignments-section">
                        <h2>Upcoming Assignments</h2>
                        <div className="assignments-list">
                            {assignments.map((task) => (
                                <Card key={task.id} className={`assignment-card ${task.status}`}>
                                    <div className="assignment-icon">
                                        <Book size={20} />
                                    </div>
                                    <div className="assignment-info">
                                        <h4>{task.title}</h4>
                                        <p>{task.course} • {task.due}</p>
                                    </div>
                                    {task.status === 'urgent' && <AlertCircle className="urgent-icon" size={20} />}
                                    <Button variant="primary" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>Start</Button>
                                </Card>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </Layout>
    );
};

export default StudentDashboard;
