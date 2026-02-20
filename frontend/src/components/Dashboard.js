import React from 'react';
import AuthService from '../services/auth.service';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const user = AuthService.getCurrentUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
        window.location.reload();
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div style={{ padding: '40px', fontFamily: 'Inter, sans-serif' }}>
            <h1>Dashboard</h1>
            <p>Welcome back, <strong>{user.email}</strong>!</p>
            <div style={{ marginTop: '20px' }}>
                <p>You are logged in as: {user.roles.join(', ')}</p>
                <button 
                    onClick={handleLogout}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '600'
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
