import React, { useState, useRef, useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { generateAIResponse } from '../utils/openai';
import './AITutor.css';

const AITutor = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', text: 'Hello! I am your AI Tutor. How can I help you with your studies today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            // Prepare messages for API
            const apiMessages = [
                { role: "system", content: "You are a helpful K-12 tutor. Answer the student's questions clearly and simply. IMPORTANT: If you do not know the answer or if the question is completely outside your knowledge base, you MUST say 'I don't know' and nothing else. Do not try to make up an answer." },
                ...messages.filter(m => m.id !== 1).map(m => ({
                    role: m.sender === 'user' ? 'user' : 'assistant',
                    content: m.text
                })),
                { role: "user", content: input }
            ];

            const aiText = await generateAIResponse(apiMessages);

            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiText }]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: "Sorry, I'm having trouble connecting to my brain right now. Please check your API key." }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <Layout role="student">
            <div className="tutor-container">
                <div className="chat-window">
                    <div className="chat-header">
                        <div className="ai-avatar">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h2>AI Tutor</h2>
                            <span className="status-dot">Online</span>
                        </div>
                    </div>

                    <div className="messages-area">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`message ${msg.sender}`}>
                                <div className="message-avatar">
                                    {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
                                </div>
                                <div className="message-bubble">
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message ai typing">
                                <div className="message-avatar"><Bot size={20} /></div>
                                <div className="message-bubble">
                                    <span className="dot"></span><span className="dot"></span><span className="dot"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="input-area">
                        <input
                            type="text"
                            placeholder="Ask a question..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <Button variant="primary" onClick={handleSend} className="send-btn">
                            <Send size={20} />
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AITutor;
