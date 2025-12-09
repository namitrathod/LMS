import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, LogOut, Sparkles } from 'lucide-react';
import './Layout.css';

const Layout = ({ children, role = 'teacher' }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    const menuItems = role === 'teacher' ? [
        { icon: LayoutDashboard, label: 'Overview', path: '/teacher' },
        { icon: BookOpen, label: 'Assignments', path: '/teacher/assignments' },
        { icon: Users, label: 'Students', path: '/teacher/students' },
        { icon: Sparkles, label: 'AI Planner', path: '/teacher/ai-planner' },
    ] : [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/student' },
        { icon: BookOpen, label: 'My Classes', path: '/student/classes' },
        { icon: Sparkles, label: 'AI Tutor', path: '/student/ai-tutor' },
    ];

    return (
        <div className="layout">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo">LMS</div>
                    <div className="role-badge">{role === 'teacher' ? 'Teacher' : 'Student'}</div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            end={item.path === '/teacher' || item.path === '/student'}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            <main className="main-content">
                <header className="top-header">
                    <h2 className="page-title">Dashboard</h2>
                    <div className="user-profile">
                        <div className="avatar">
                            {role === 'teacher' ? 'T' : 'S'}
                        </div>
                    </div>
                </header>
                <div className="content-scrollable">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
