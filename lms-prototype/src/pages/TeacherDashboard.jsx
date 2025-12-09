import React from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { Users, FileText, TrendingUp, Clock, Plus } from 'lucide-react';
import './TeacherDashboard.css';

const TeacherDashboard = () => {
    const stats = [
        { label: 'Active Students', value: '124', icon: Users, change: '+12%' },
        { label: 'Pending Grading', value: '18', icon: FileText, change: '-5%' },
        { label: 'Class Average', value: '86%', icon: TrendingUp, change: '+2%' },
    ];

    const recentActivity = [
        { id: 1, type: 'submission', student: 'Alice Johnson', assignment: 'Photosynthesis Essay', time: '10 mins ago' },
        { id: 2, type: 'question', student: 'Bob Smith', question: 'Help with cell division?', time: '25 mins ago' },
        { id: 3, type: 'submission', student: 'Charlie Brown', assignment: 'Math Quiz 3', time: '1 hour ago' },
    ];

    return (
        <Layout role="teacher">
            <div className="dashboard-grid">
                {/* Stats Row */}
                <div className="stats-row">
                    {stats.map((stat, index) => (
                        <Card key={index} className="stat-card">
                            <div className="stat-icon-wrapper">
                                <stat.icon size={24} />
                            </div>
                            <div className="stat-content">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                                <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                                    {stat.change} from last week
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="main-dashboard-content">
                    <div className="section-header">
                        <h2>Recent Activity</h2>
                        <Button variant="glass" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>View All</Button>
                    </div>

                    <div className="activity-list">
                        {recentActivity.map((item) => (
                            <Card key={item.id} className="activity-item">
                                <div className="activity-icon">
                                    {item.type === 'submission' ? <FileText size={20} /> : <Clock size={20} />}
                                </div>
                                <div className="activity-details">
                                    <h4>{item.student}</h4>
                                    <p>{item.type === 'submission' ? `Submitted: ${item.assignment}` : `Asked: "${item.question}"`}</p>
                                </div>
                                <span className="activity-time">{item.time}</span>
                                <Button variant="glass" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
                                    {item.type === 'submission' ? 'Grade' : 'Reply'}
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / AI Teaser */}
                <div className="quick-actions">
                    <Card className="ai-teaser-card">
                        <div className="ai-badge">New AI Feature</div>
                        <h3>AI Lesson Planner</h3>
                        <p>Generate comprehensive lesson plans in seconds.</p>
                        <Button variant="primary" style={{ width: '100%' }}>Try it now</Button>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default TeacherDashboard;
