import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import Button from '../UI/Button';
import './Layout.css';

const Header = () => {
    const { currentUser, logout } = useAppContext();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Format path to title (e.g., /staff -> Staff Management)
    const getPageTitle = () => {
        const path = location.pathname.substring(1);
        if (!path) return 'Dashboard';
        if (path === 'staff') return 'Staff Management';
        return path.charAt(0).toUpperCase() + path.slice(1);
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    };

    return (
        <header className="header">
            <div className="header-title">
                {getPageTitle()}
            </div>
            <div className="header-right">
                <div className="user-profile">
                    <div className="avatar">
                        {getInitials(currentUser?.name)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{currentUser?.name || 'User'}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                            {currentUser?.role || 'Guest'}
                        </span>
                    </div>
                </div>
                <Button variant="secondary" onClick={handleLogout} style={{ padding: '8px' }} title="Logout">
                    <LogOut size={18} />
                </Button>
            </div>
        </header>
    );
};

export default Header;
