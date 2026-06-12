import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Lock, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Card from '../components/UI/Card';
import './Pages.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAppContext();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!username || !password) {
            setError('Please enter both username and password.');
            return;
        }

        const success = login(username, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Invalid username or password.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-wrapper">
                <div className="login-brand">
                    <div className="login-logo">
                        <Package size={40} color="var(--color-primary)" />
                    </div>
                    <h1>Trinity Hardware</h1>
                    <p>Sign in to manage your inventory</p>
                </div>

                <Card className="login-card">
                    <form onSubmit={handleLogin} className="login-form">
                        {error && <div className="login-error">{error}</div>}

                        <div className="input-group-icon">
                            <User size={18} className="input-icon" />
                            <Input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="input-group-icon">
                            <Lock size={18} className="input-icon" />
                            <Input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <Button type="submit" variant="primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
                            Sign In
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Login;
