import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    TrendingUp,
    Users,
    FileBox,
    UserCog
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Layout.css';

const Sidebar = () => {
    const { currentUser } = useAppContext();

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Inventory', path: '/inventory', icon: <Package size={20} /> },
        { name: 'Purchases', path: '/purchases', icon: <ShoppingCart size={20} /> },
        { name: 'Sales', path: '/sales', icon: <TrendingUp size={20} /> },
        { name: 'Suppliers', path: '/suppliers', icon: <Users size={20} /> },
        { name: 'Reports', path: '/reports', icon: <FileBox size={20} /> },
    ];

    if (currentUser?.role === 'admin') {
        navItems.push({ name: 'Staff Management', path: '/staff', icon: <UserCog size={20} /> });
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <Package size={28} />
                <span>Trinity Hardware</span>
            </div>
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
