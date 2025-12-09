import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { Sparkles, BookOpen, Clock, CheckCircle, Loader, AlertTriangle } from 'lucide-react';
import { generateAIResponse } from '../utils/openai';
import './AILessonPlanner.css';

const AILessonPlanner = () => {
    const [topic, setTopic] = useState('');
    const [grade, setGrade] = useState('9');
    const [isGenerating, setIsGenerating] = useState(false);
    const [lessonPlan, setLessonPlan] = useState(null);
    const [error, setError] = useState(null);

    const handleGenerate = async () => {
        if (!topic) return;
        setIsGenerating(true);
        setError(null);
        setLessonPlan(null);

        try {
            const systemPrompt = `You are an expert K-12 lesson planner. Generate a structured lesson plan for the given topic and grade level.
      Output MUST be a valid JSON object with the following structure:
      {
        "title": "Lesson Title",
        "objectives": ["Objective 1", "Objective 2", ...],
        "activities": [
          { "time": "10 min", "title": "Activity Title", "desc": "Brief description" },
          ...
        ],
        "resources": ["Resource 1", "Resource 2", ...]
      }`;

            const userPrompt = `Create a lesson plan for: "${topic}" for Grade ${grade}. Duration: 60 mins.`;

            const response = await generateAIResponse([
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ], true); // Enable JSON mode

            const parsedPlan = JSON.parse(response);
            setLessonPlan(parsedPlan);
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to generate lesson plan. Please check your API key.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <Layout role="teacher">
            <div className="planner-container">
                <header className="planner-header">
                    <h1><Sparkles className="icon-sparkle" /> AI Lesson Planner</h1>
                    <p>Describe your topic, and let our AI structure the perfect lesson for you.</p>
                </header>

                <div className="planner-content">
                    <Card className="input-section">
                        <div className="form-group">
                            <label>Topic / Subject</label>
                            <input
                                type="text"
                                placeholder="e.g. Photosynthesis, The Civil War, Quadratic Equations"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Grade Level</label>
                                <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                                    <option value="K">Kindergarten</option>
                                    <option value="1">1st Grade</option>
                                    <option value="2">2nd Grade</option>
                                    <option value="3">3rd Grade</option>
                                    <option value="4">4th Grade</option>
                                    <option value="5">5th Grade</option>
                                    <option value="6">6th Grade</option>
                                    <option value="7">7th Grade</option>
                                    <option value="8">8th Grade</option>
                                    <option value="9">9th Grade</option>
                                    <option value="10">10th Grade</option>
                                    <option value="11">11th Grade</option>
                                    <option value="12">12th Grade</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Duration</label>
                                <select>
                                    <option>45 mins</option>
                                    <option>60 mins</option>
                                    <option>90 mins</option>
                                </select>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            onClick={handleGenerate}
                            disabled={isGenerating || !topic}
                            className="generate-btn"
                        >
                            {isGenerating ? <><Loader className="spin" size={18} /> Generating...</> : <><Sparkles size={18} /> Generate Lesson Plan</>}
                        </Button>
                        {error && (
                            <div style={{ marginTop: '1rem', color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <AlertTriangle size={18} /> {error}
                            </div>
                        )}
                    </Card>

                    {lessonPlan && (
                        <div className="result-section">
                            <Card className="lesson-plan-card">
                                <div className="plan-header">
                                    <h2>{lessonPlan.title}</h2>
                                    <Button variant="glass" style={{ fontSize: '0.8rem' }}>Save to Library</Button>
                                </div>

                                <div className="plan-section">
                                    <h3><CheckCircle size={18} /> Learning Objectives</h3>
                                    <ul>
                                        {lessonPlan.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                                    </ul>
                                </div>

                                <div className="plan-section">
                                    <h3><Clock size={18} /> Timeline</h3>
                                    <div className="timeline">
                                        {lessonPlan.activities.map((act, i) => (
                                            <div key={i} className="timeline-item">
                                                <span className="time-badge">{act.time}</span>
                                                <div className="timeline-content">
                                                    <strong>{act.title}</strong>
                                                    <p>{act.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="plan-section">
                                    <h3><BookOpen size={18} /> Recommended Resources</h3>
                                    <div className="resources-list">
                                        {lessonPlan.resources.map((res, i) => (
                                            <span key={i} className="resource-tag">{res}</span>
                                        ))}
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default AILessonPlanner;
