import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/auth.service';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        try {
            await AuthService.login(email, password);
            navigate('/dashboard');
            window.location.reload();
        } catch (error) {
            const resMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            setMessage(resMessage);
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-left">
                <div className="logo-section">
                    <div className="logo-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.477 2 2 6.477 2 12C2 13.591 2.373 15.095 3.034 16.425L2 22L7.575 20.966C8.905 21.627 10.409 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2Z" fill="white"/>
                            <path d="M7 10H17M7 14H13" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <span className="logo-text">HelpDesk</span>
                </div>
                <div className="hero-text">
                    <h1>Customer Support Reimagined.</h1>
                    <p>Join thousands of forward-thinking companies that use HelpDesk to deliver lightning-fast support and build lasting customer relationships.</p>
                </div>
                <div className="footer-links">
                    <span>© 2026 HelpDesk Inc.</span>
                    <span>•</span>
                    <a href="#privacy">Privacy Policy</a>
                    <span>•</span>
                    <a href="#terms">Terms</a>
                </div>
            </div>
            <div className="login-right">
                <div className="form-wrapper">
                    <h2>Welcome back</h2>
                    <p className="subtitle">Enter your details to access your workspace.</p>
                    
                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                placeholder="name@company.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        
                        {message && <div className="error-message">{message}</div>}
                        
                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? <span className="spinner"></span> : 'Sign In'}
                        </button>
                    </form>
                    
                    <div className="signup-prompt">
                        Don't have an account? <Link to="/signup">Sign up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
