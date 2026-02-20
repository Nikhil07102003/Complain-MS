import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/auth.service';
import './Login.css'; // Reusing Login styles for consistency

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [successful, setSuccessful] = useState(false);
    
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setMessage('');
        setSuccessful(false);
        setLoading(true);

        try {
            await AuthService.register(email, password);
            setMessage("Registered successfully! Redirecting to login...");
            setSuccessful(true);
            setLoading(false);
            setTimeout(() => navigate('/login'), 2000);
        } catch (error) {
            const resMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
            setMessage(resMessage);
            setSuccessful(false);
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
                    <h1>Join the future of support.</h1>
                    <p>Create an account to start managing your tickets efficiently and providing top-notch customer support.</p>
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
                    <h2>Create Account</h2>
                    <p className="subtitle">Join thousands of companies using HelpDesk.</p>
                    
                    <form onSubmit={handleSignup}>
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
                        
                        {message && (
                            <div className={successful ? "success-message" : "error-message"}>
                                {message}
                            </div>
                        )}
                        
                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? <span className="spinner"></span> : 'Sign Up'}
                        </button>
                    </form>
                    
                    <div className="signup-prompt">
                        Already have an account? <Link to="/login">Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
