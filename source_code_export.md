# Source Code Export

## src\components\Layout\Header.jsx

``jsx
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
``

## src\components\Layout\Layout.css

``css
/* src/components/Layout/Layout.css */

.layout {
    display: flex;
    min-height: 100vh;
    background-color: var(--bg-main);
}

/* Sidebar */
.sidebar {
    width: var(--sidebar-width);
    background-color: rgba(11, 15, 25, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-right: 1px solid var(--border-color);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 40;
    color: var(--color-gray-200);
}

.sidebar-header {
    height: var(--header-height);
    display: flex;
    align-items: center;
    padding: 0 var(--spacing-lg);
    border-bottom: 1px solid var(--border-color);
    font-weight: 700;
    font-size: 1.5rem;
    color: white;
    gap: 12px;
    letter-spacing: -0.02em;
}

.sidebar-header svg {
    filter: drop-shadow(0 0 8px rgba(99, 102, 241, 0.5));
}

.sidebar-nav {
    flex: 1;
    padding: var(--spacing-lg) 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.nav-item {
    display: flex;
    align-items: center;
    padding: 12px var(--spacing-lg);
    margin: 0 var(--spacing-sm);
    border-radius: var(--radius-md);
    color: var(--color-gray-400);
    font-weight: 500;
    transition: all var(--transition-normal);
    gap: 12px;
    position: relative;
    overflow: hidden;
}

.nav-item:hover {
    background-color: rgba(255, 255, 255, 0.03);
    color: white;
    transform: translateX(4px);
}

.nav-item.active {
    background-color: var(--color-primary-light);
    color: var(--color-primary);
    box-shadow: inset 0 0 0 1px rgba(99, 102, 241, 0.2);
}

.nav-item.active::before {
    content: '';
    position: absolute;
    left: -8px;
    top: 50%;
    transform: translateY(-50%);
    height: 60%;
    width: 12px;
    background-color: var(--color-primary);
    border-radius: 6px;
    box-shadow: 0 0 10px var(--color-primary);
}

/* Header */
.header {
    height: var(--header-height);
    background-color: rgba(11, 15, 25, 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 var(--spacing-xl);
    position: sticky;
    top: 0;
    z-index: 30;
}

.header-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: white;
    letter-spacing: -0.01em;
}

.header-right {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
}

.user-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 12px 6px 6px;
    border-radius: var(--radius-pill);
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid transparent;
    transition: all var(--transition-fast);
    cursor: pointer;
}

.user-profile:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.1);
}

.avatar {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-pill);
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 1rem;
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
}

/* Main Content */
.main-content {
    flex: 1;
    margin-left: var(--sidebar-width);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.page-content {
    padding: var(--spacing-xl);
    flex: 1;
}

/* Utility layout classes */
.flex-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
``

## src\components\Layout\Layout.jsx

``jsx
import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="page-content">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
``

## src\components\Layout\Sidebar.jsx

``jsx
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
``

## src\components\UI\Button.jsx

``jsx
import React from 'react';
import './UI.css';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    return (
        <button
            className={`btn btn-${variant} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
``

## src\components\UI\Card.jsx

``jsx
import React from 'react';
import './UI.css';

const Card = ({ title, children, headerAction, className = '' }) => {
    return (
        <div className={`card ${className}`}>
            {(title || headerAction) && (
                <div className="card-header">
                    {title && <span>{title}</span>}
                    {headerAction && <div>{headerAction}</div>}
                </div>
            )}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

export default Card;
``

## src\components\UI\Input.jsx

``jsx
import React from 'react';
import './UI.css';

const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className={`input-group ${className}`}>
            {label && <label htmlFor={id} className="input-label">{label}</label>}
            <input
                id={id}
                className="input-field"
                {...props}
            />
            {error && <span className="text-sm text-danger">{error}</span>}
        </div>
    );
};

export default Input;
``

## src\components\UI\Modal.jsx

``jsx
import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './UI.css';

const Modal = ({ isOpen, onClose, title, children }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button className="modal-close" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>
                <div className="modal-body">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
``

## src\components\UI\Table.jsx

``jsx
import React from 'react';
import './UI.css';

const Table = ({ columns, data, keyField = 'id' }) => {
    return (
        <div className="table-wrapper">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((col, index) => (
                            <th key={index}>{col.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((row) => (
                            <tr key={row[keyField]}>
                                {columns.map((col, index) => (
                                    <td key={index}>
                                        {col.render ? col.render(row) : row[col.accessor]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} style={{ textAlign: 'center', padding: '24px' }}>
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
``

## src\components\UI\UI.css

``css
/* src/components/UI/UI.css */

/* Button */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
    padding: 10px 20px;
    border-radius: var(--radius-md);
    font-weight: 600;
    font-size: 0.875rem;
    transition: all var(--transition-normal);
    user-select: none;
    letter-spacing: 0.02em;
    position: relative;
    overflow: hidden;
    z-index: 1;
}

.btn::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0));
    opacity: 0;
    transition: opacity var(--transition-normal);
    z-index: -1;
}

.btn:hover::after {
    opacity: 1;
}

.btn:active {
    transform: translateY(2px) scale(0.97);
}

.btn-primary {
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
    color: white;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-primary:hover {
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.6);
    transform: translateY(-2px);
}

.btn-secondary {
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-primary);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(4px);
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-danger {
    background: linear-gradient(135deg, var(--color-danger), #be123c);
    color: white;
    box-shadow: 0 4px 15px rgba(244, 63, 94, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-danger:hover {
    box-shadow: 0 6px 20px rgba(244, 63, 94, 0.5);
    transform: translateY(-2px);
}

/* Card */
.card {
    background-color: var(--bg-surface);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--border-color);
    overflow: hidden;
    transition: all var(--transition-normal);
    position: relative;
}

.card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
    z-index: 1;
}

.card:hover {
    box-shadow: var(--shadow-xl), var(--shadow-glow);
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.15);
}

.card-header {
    padding: var(--spacing-lg) var(--spacing-xl);
    border-bottom: 1px solid var(--border-color);
    font-weight: 600;
    font-size: 1.125rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255, 255, 255, 0.02);
}

.card-body {
    padding: var(--spacing-xl);
}

/* Input */
.input-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: var(--spacing-md);
}

.input-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text-secondary);
    letter-spacing: 0.02em;
}

.input-field {
    padding: 12px 16px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
    background-color: rgba(0, 0, 0, 0.2);
    font-size: 0.95rem;
    color: var(--text-primary);
    transition: all var(--transition-fast);
    width: 100%;
}

.input-field:focus {
    outline: none;
    border-color: var(--color-primary);
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
}

.input-field::placeholder {
    color: var(--color-gray-600);
}

/* Table */
.table-wrapper {
    overflow-x: auto;
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    background: rgba(0,0,0,0.1);
}

.table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    text-align: left;
}

.table th {
    background-color: rgba(255, 255, 255, 0.03);
    padding: 16px;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--text-secondary);
    font-weight: 600;
    border-bottom: 1px solid var(--border-color);
}

.table td {
    padding: 16px;
    font-size: 0.9rem;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-primary);
    transition: background-color var(--transition-fast);
}

.table tr:last-child td {
    border-bottom: none;
}

.table tr:hover td {
    background-color: rgba(255, 255, 255, 0.04);
}

/* Modal */
.modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
    animation: fadeIn 0.3s ease-out forwards;
}

.modal-content {
    background-color: var(--bg-surface-solid);
    border-radius: var(--radius-xl);
    width: 100%;
    max-width: 540px;
    box-shadow: var(--shadow-xl), 0 0 0 1px var(--border-color);
    display: flex;
    flex-direction: column;
    animation: slideUpBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    position: relative;
    overflow: hidden;
}

.modal-content::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 4px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-primary-hover));
}

.modal-header {
    padding: var(--spacing-lg) var(--spacing-xl);
    border-bottom: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255, 255, 255, 0.02);
}

.modal-header h2 {
    font-size: 1.25rem;
    font-weight: 600;
}

.modal-close {
    color: var(--text-secondary);
    background: rgba(255,255,255,0.05);
    border: 1px solid transparent;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
}

.modal-close:hover {
    background-color: rgba(244, 63, 94, 0.1);
    color: var(--color-danger);
    border-color: rgba(244, 63, 94, 0.2);
    transform: rotate(90deg);
}

.modal-body {
    padding: var(--spacing-xl);
    max-height: 70vh;
    overflow-y: auto;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUpBounce {
    from { opacity: 0; transform: translateY(40px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Badges */
.badge {
    display: inline-flex;
    align-items: center;
    padding: 6px 12px;
    border-radius: var(--radius-pill);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.1);
}

.badge-success { background-color: var(--color-success-bg); color: var(--color-success-text); }
.badge-warning { background-color: var(--color-warning-bg); color: var(--color-warning-text); }
.badge-danger { background-color: var(--color-danger-bg); color: var(--color-danger-text); }
.badge-primary { background-color: var(--color-primary-light); color: var(--color-primary); }
``

## src\context\AppContext.js

``js
import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// Base API URL
const API_URL = 'http://localhost:5000/api';

export const AppProvider = ({ children }) => {
    // State initialized as empty arrays
    const [users, setUsers] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [purchases, setPurchases] = useState([]);
    const [sales, setSales] = useState([]);

    // Auth state persists only in session for now
    const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem('imp_currentUser')) || null);

    // Initial Data Fetch
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, invRes, suppRes, custRes, purchRes, salesRes] = await Promise.all([
                    fetch(`${API_URL}/users`),
                    fetch(`${API_URL}/inventory`),
                    fetch(`${API_URL}/suppliers`),
                    fetch(`${API_URL}/customers`),
                    fetch(`${API_URL}/purchases`),
                    fetch(`${API_URL}/sales`)
                ]);

                if (usersRes.ok) setUsers(await usersRes.json());
                if (invRes.ok) setInventory(await invRes.json());
                if (suppRes.ok) setSuppliers(await suppRes.json());
                if (custRes.ok) setCustomers(await custRes.json());
                if (purchRes.ok) setPurchases(await purchRes.json());
                if (salesRes.ok) setSales(await salesRes.json());
            } catch (error) {
                console.error("Failed to fetch initial data:", error);
            }
        };

        fetchData();
    }, []);

    useEffect(() => { localStorage.setItem('imp_currentUser', JSON.stringify(currentUser)); }, [currentUser]);

    // Auth functions
    const login = (username, password) => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const logout = () => {
        setCurrentUser(null);
    };

    // --- REUSABLE REFETCH METHOD ---
    const refreshData = async (endpoint, setter) => {
        try {
            const res = await fetch(`${API_URL}/${endpoint}`);
            if (res.ok) setter(await res.json());
        } catch (error) {
            console.error(`Error refreshing ${endpoint}:`, error);
        }
    };

    // --- Inventory functions ---
    const addInventoryItem = async (item) => {
        const newItem = { ...item, id: `i${Date.now()}` };
        try {
            const res = await fetch(`${API_URL}/inventory`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newItem)
            });
            if (res.ok) {
                setInventory([...inventory, newItem]);
            }
        } catch (error) { console.error(error); }
    };

    const updateInventoryItem = async (id, updatedItem) => {
        try {
            const res = await fetch(`${API_URL}/inventory/${id}`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedItem)
            });
            if (res.ok) {
                setInventory(inventory.map(item => item.id === id ? { ...item, ...updatedItem } : item));
            }
        } catch (error) { console.error(error); }
    };

    const deleteInventoryItem = async (id) => {
        try {
            const res = await fetch(`${API_URL}/inventory/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setInventory(inventory.filter(item => item.id !== id));
            }
        } catch (error) { console.error(error); }
    };

    // --- Supplier functions ---
    const addSupplier = async (supplier) => {
        const newSupplier = { ...supplier, id: `s${Date.now()}` };
        try {
            const res = await fetch(`${API_URL}/suppliers`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newSupplier)
            });
            if (res.ok) setSuppliers([...suppliers, newSupplier]);
        } catch (error) { console.error(error); }
    };

    const updateSupplier = async (id, updatedSupplier) => {
        try {
            const res = await fetch(`${API_URL}/suppliers/${id}`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedSupplier)
            });
            if (res.ok) setSuppliers(suppliers.map(sup => sup.id === id ? { ...sup, ...updatedSupplier } : sup));
        } catch (error) { console.error(error); }
    };

    const deleteSupplier = async (id) => {
        try {
            const res = await fetch(`${API_URL}/suppliers/${id}`, { method: 'DELETE' });
            if (res.ok) setSuppliers(suppliers.filter(sup => sup.id !== id));
        } catch (error) { console.error(error); }
    };

    // --- Customer functions ---
    const addCustomer = async (customer) => {
        const newCustomer = { ...customer, id: `c${Date.now()}` };
        try {
            const res = await fetch(`${API_URL}/customers`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCustomer)
            });
            if (res.ok) setCustomers([...customers, newCustomer]);
        } catch (error) { console.error(error); }
    };

    const updateCustomer = async (id, updatedCustomer) => {
        try {
            const res = await fetch(`${API_URL}/customers/${id}`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedCustomer)
            });
            if (res.ok) setCustomers(customers.map(cust => cust.id === id ? { ...cust, ...updatedCustomer } : cust));
        } catch (error) { console.error(error); }
    };

    const deleteCustomer = async (id) => {
        try {
            const res = await fetch(`${API_URL}/customers/${id}`, { method: 'DELETE' });
            if (res.ok) setCustomers(customers.filter(cust => cust.id !== id));
        } catch (error) { console.error(error); }
    };

    // --- Purchase functions ---
    const addPurchase = async (purchaseData) => {
        const newPurchaseId = `p${Date.now()}`;
        const newDate = new Date().toISOString();

        let newInventoryItems = [];
        let itemsForPayload = [];

        purchaseData.items.forEach(purchasedItem => {
            if (purchasedItem.isNewItem) {
                const newItemId = `i${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
                newInventoryItems.push({
                    id: newItemId,
                    name: purchasedItem.newItemData.name,
                    category: purchasedItem.newItemData.category,
                    sku: purchasedItem.newItemData.sku,
                    stock: purchasedItem.quantity, // Initial stock
                    price: purchasedItem.newItemData.price || 0,
                    reorderLevel: purchasedItem.newItemData.reorderLevel || 5
                });
                itemsForPayload.push({
                    inventoryId: newItemId,
                    quantity: purchasedItem.quantity,
                    unitCost: purchasedItem.unitCost
                });
            } else {
                itemsForPayload.push({
                    inventoryId: purchasedItem.inventoryId,
                    quantity: purchasedItem.quantity,
                    unitCost: purchasedItem.unitCost
                });
            }
        });

        const payload = {
            id: newPurchaseId,
            date: newDate,
            supplierId: purchaseData.supplierId,
            totalAmount: purchaseData.totalAmount,
            items: itemsForPayload,
            newInventoryItems: newInventoryItems // The backend knows how to unpack this and insert them into the DB
        };

        try {
            const res = await fetch(`${API_URL}/purchases`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                // To keep it simple, just refresh purchases and inventory from the database
                // since the backend logic triggers inventory updates
                await refreshData('purchases', setPurchases);
                await refreshData('inventory', setInventory);
            }
        } catch (error) { console.error("Error adding purchase:", error); }
    };

    const updatePurchase = async (id, updatedPurchaseData) => {
        // Full update logic requires a lot of backend transaction diff logic. 
        // For right now, a common pattern is to DELETE then ADD the new payload (or just let the backend handle complex updates).
        // Standard backend CRUD PUT request: (assuming backend implemented it, but backend lacks a complex PUT for purchases right now)
        // Since we didn't implement a PUT for purchases in server.js due to the stock math complexity, it's safer to delete then recreate.
        deletePurchase(id).then(() => {
            addPurchase(updatedPurchaseData);
        });
    };

    const deletePurchase = async (id) => {
        try {
            const res = await fetch(`${API_URL}/purchases/${id}`, { method: 'DELETE' });
            if (res.ok) {
                await refreshData('purchases', setPurchases);
                await refreshData('inventory', setInventory);
            }
        } catch (error) { console.error(error); }
    };

    // --- Sales functions ---
    const addSale = async (saleData) => {
        let finalCustomerId = saleData.customerId;
        let newCustomer = null;

        if (saleData.newCustomerData) {
            finalCustomerId = `c${Date.now()}`;
            newCustomer = {
                id: finalCustomerId,
                name: saleData.newCustomerData.name,
                contactNumber: saleData.newCustomerData.phone,
                email: '',
                address: ''
            };
            try {
                await fetch(`${API_URL}/customers`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newCustomer)
                });
            } catch (error) { console.error(error); }
        }

        const payload = {
            id: `sl${Date.now()}`,
            date: new Date().toISOString(),
            ...saleData,
            customerId: finalCustomerId
        };

        delete payload.newCustomerData;

        try {
            const res = await fetch(`${API_URL}/sales`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                await refreshData('sales', setSales);
                await refreshData('inventory', setInventory);
                if (newCustomer) await refreshData('customers', setCustomers);
            }
        } catch (error) { console.error(error); }
    };

    const updateSale = async (id, updatedSaleData) => {
        // Similar to Purchases: Recreate
        deleteSale(id).then(() => {
            addSale(updatedSaleData);
        });
    };

    const deleteSale = async (id) => {
        try {
            const res = await fetch(`${API_URL}/sales/${id}`, { method: 'DELETE' });
            if (res.ok) {
                await refreshData('sales', setSales);
                await refreshData('inventory', setInventory);
            }
        } catch (error) { console.error(error); }
    };

    // --- User Management functions ---
    const addUser = async (userData) => {
        const newUser = { ...userData, id: `u${Date.now()}` };
        try {
            const res = await fetch(`${API_URL}/users`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            });
            if (res.ok) setUsers([...users, newUser]);
        } catch (error) { console.error(error); }
    };

    const updateUser = async (id, updatedUser) => {
        try {
            const res = await fetch(`${API_URL}/users/${id}`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedUser)
            });
            if (res.ok) setUsers(users.map(u => u.id === id ? { ...u, ...updatedUser } : u));
        } catch (error) { console.error(error); }
    };

    const deleteUser = async (id) => {
        try {
            const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE' });
            if (res.ok) setUsers(users.filter(u => u.id !== id));
        } catch (error) { console.error(error); }
    };

    const value = {
        users, currentUser, login, logout, addUser, updateUser, deleteUser,
        inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem,
        suppliers, addSupplier, updateSupplier, deleteSupplier,
        customers, addCustomer, updateCustomer, deleteCustomer,
        purchases, addPurchase, updatePurchase, deletePurchase,
        sales, addSale, updateSale, deleteSale
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
``

## src\data\mockData.js

``js
// src/data/mockData.js

export const initialUsers = [
    { id: 'u1', username: 'admin', password: 'password123', role: 'admin', name: 'Admin User' },
    { id: 'u2', username: 'staff1', password: 'password123', role: 'staff', name: 'John Doe' },
];

export const initialInventory = [
    { id: 'i1', name: 'Laptop Pro', category: 'Electronics', sku: 'LAP-001', stock: 45, price: 1200, reorderLevel: 10 },
    { id: 'i2', name: 'Wireless Mouse', category: 'Accessories', sku: 'MOU-002', stock: 120, price: 25, reorderLevel: 20 },
    { id: 'i3', name: 'Office Chair', category: 'Furniture', sku: 'CHR-003', stock: 15, price: 150, reorderLevel: 5 },
    { id: 'i4', name: 'Mechanical Keyboard', category: 'Accessories', sku: 'KEY-004', stock: 8, price: 85, reorderLevel: 10 },
];

export const initialSuppliers = [
    { id: 's1', name: 'TechCom Supplies', contactPerson: 'Jane Smith', email: 'jane@techcom.com', phone: '123-456-7890' },
    { id: 's2', name: 'Office Essentials Hub', contactPerson: 'Bob Johnson', email: 'bob@officeessentials.com', phone: '098-765-4321' },
];

export const initialCustomers = [
    { id: 'c1', name: 'Acme Corp', contactNumber: '555-1234', email: 'contact@acmecorp.com', address: '123 Main St, Anytown' },
    { id: 'c2', name: 'Globex Corporation', contactNumber: '555-5678', email: 'info@globex.com', address: '456 Business Rd, Springfield' },
];

// To track purchases from suppliers
export const initialPurchases = [
    { id: 'p1', date: '2023-10-01T10:00:00Z', supplierId: 's1', items: [{ inventoryId: 'i1', quantity: 20, unitCost: 1000 }], totalAmount: 20000 },
    { id: 'p2', date: '2023-10-05T14:30:00Z', supplierId: 's2', items: [{ inventoryId: 'i3', quantity: 10, unitCost: 100 }], totalAmount: 1000 },
];

// To track sales to customers
export const initialSales = [
    { id: 'sl1', customerId: 'c1', date: '2023-10-15T09:15:00Z', items: [{ inventoryId: 'i1', quantity: 2, price: 1200 }, { inventoryId: 'i2', quantity: 5, price: 25 }], totalAmount: 2525 },
    { id: 'sl2', customerId: null, date: '2023-10-18T16:45:00Z', items: [{ inventoryId: 'i4', quantity: 1, price: 85 }], totalAmount: 85 },
];
``

## src\pages\Dashboard.jsx

``jsx
import React, { useMemo } from 'react';
import { Package, TrendingUp, IndianRupee } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { useAppContext } from '../context/AppContext';
import Card from '../components/UI/Card';
import './Pages.css';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444'];

const Dashboard = () => {
    const { inventory, sales, purchases, suppliers } = useAppContext();

    // Calculate statistics
    const stats = useMemo(() => {
        const totalInventoryItems = inventory.reduce((sum, item) => sum + Number(item.stock || 0), 0);
        const lowStockItems = inventory.filter(item => Number(item.stock || 0) <= Number(item.reorderLevel || 0)).length;
        const totalSales = sales.reduce((sum, sale) => sum + Number(sale.totalAmount || 0), 0);
        const totalPurchases = purchases.reduce((sum, purchase) => sum + Number(purchase.totalAmount || 0), 0);

        return {
            totalInventoryItems,
            lowStockItems,
            totalSales,
            totalPurchases,
            profit: totalSales - totalPurchases,
            totalSuppliers: suppliers.length
        };
    }, [inventory, sales, purchases, suppliers]);

    // Prepare chart data
    const inventoryCategoryData = useMemo(() => {
        const categories = {};
        inventory.forEach(item => {
            if (categories[item.category]) {
                categories[item.category] += Number(item.stock || 0);
            } else {
                categories[item.category] = Number(item.stock || 0);
            }
        });
        return Object.keys(categories).map(key => ({ name: key, value: categories[key] }));
    }, [inventory]);

    // Combine sales and purchases by date for a chart
    const revenueExpenseData = useMemo(() => {
        const dataMap = {};

        sales.forEach(s => {
            const date = new Date(s.date).toLocaleDateString();
            if (!dataMap[date]) dataMap[date] = { date, Sales: 0, Purchases: 0 };
            dataMap[date].Sales += Number(s.totalAmount || 0);
        });

        purchases.forEach(p => {
            const date = new Date(p.date).toLocaleDateString();
            if (!dataMap[date]) dataMap[date] = { date, Sales: 0, Purchases: 0 };
            dataMap[date].Purchases += Number(p.totalAmount || 0);
        });

        return Object.values(dataMap).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [sales, purchases]);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Dashboard Overview</h1>
            </div>

            <div className="dashboard-grid">
                <Card>
                    <div className="stat-card">
                        <div className="stat-icon primary">
                            <Package size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Total Inventory Items</h3>
                            <p>{stats.totalInventoryItems}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="stat-card">
                        <div className="stat-icon success">
                            <TrendingUp size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Total Sales Revenue</h3>
                            <p>â‚¹{Number(stats.totalSales || 0).toLocaleString()}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="stat-card">
                        <div className="stat-icon warning">
                            <IndianRupee size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Net Profit/Loss</h3>
                            <p style={{ color: stats.profit >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                                â‚¹{Number(stats.profit || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="stat-card">
                        <div className="stat-icon danger">
                            <package size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Low Stock Items</h3>
                            <p>{stats.lowStockItems}</p>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="dashboard-charts">
                <Card title="Sales vs Purchases">
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueExpenseData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                                <XAxis dataKey="date" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                                />
                                <Legend />
                                <Bar dataKey="Sales" fill="var(--color-success)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Purchases" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Inventory by Category">
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={inventoryCategoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {inventoryCategoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
``

## src\pages\Inventory.jsx

``jsx
import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';

const Inventory = () => {
    const { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem, currentUser } = useAppContext();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '', category: '', sku: '', stock: 0, price: 0, reorderLevel: 5
    });
    const [searchTerm, setSearchTerm] = useState('');

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData(item);
        } else {
            setEditingItem(null);
            setFormData({ name: '', category: '', sku: '', stock: 0, price: 0, reorderLevel: 5 });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const dataToSave = {
            ...formData,
            stock: Number(formData.stock),
            price: Number(formData.price),
            reorderLevel: Number(formData.reorderLevel)
        };

        if (editingItem) {
            updateInventoryItem(editingItem.id, dataToSave);
        } else {
            addInventoryItem(dataToSave);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            deleteInventoryItem(id);
        }
    };

    const filteredInventory = useMemo(() => {
        if (!searchTerm) return inventory;
        const lowercasedTerm = searchTerm.toLowerCase();
        return inventory.filter(item => 
            (item.name && item.name.toLowerCase().includes(lowercasedTerm)) ||
            (item.sku && item.sku.toLowerCase().includes(lowercasedTerm)) ||
            (item.category && item.category.toLowerCase().includes(lowercasedTerm))
        );
    }, [inventory, searchTerm]);

    const columns = [
        { header: 'SKU', accessor: 'sku' },
        { header: 'Product Name', accessor: 'name' },
        { header: 'Category', accessor: 'category' },
        { header: 'Price', render: (row) => `â‚¹${Number(row.price || 0).toFixed(2)}` },
        {
            header: 'Stock',
            render: (row) => (
                <span className={`badge ${Number(row.stock) <= Number(row.reorderLevel) ? 'badge-danger' : 'badge-success'}`}>
                    {row.stock} unit{Number(row.stock) !== 1 ? 's' : ''}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="secondary" onClick={() => handleOpenModal(row)} style={{ padding: '6px' }} title="Edit">
                        <Edit2 size={16} />
                    </Button>
                    {currentUser?.role === 'admin' && (
                        <Button variant="danger" onClick={() => handleDelete(row.id)} style={{ padding: '6px' }} title="Delete">
                            <Trash2 size={16} />
                        </Button>
                    )}
                </div>
            )
        }
    ];

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Inventory Management</h1>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div className="input-group-icon" style={{ margin: 0 }}>
                        <Search size={18} className="input-icon" />
                        <input
                            type="text"
                            placeholder="Search item, SKU or category..."
                            className="input-field"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '40px', minWidth: '250px' }}
                        />
                    </div>
                    <Button onClick={() => handleOpenModal()}>
                        <Plus size={18} />
                        Add Item
                    </Button>
                </div>
            </div>

            <Card>
                <Table columns={columns} data={filteredInventory} />
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingItem ? 'Edit Inventory Item' : 'Add New Item'}
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <Input
                            label="SKU"
                            required
                            value={formData.sku}
                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                        />
                        <Input
                            label="Product Name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <Input
                            label="Category"
                            required
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        />
                        <Input
                            label="Price (â‚¹)"
                            type="number"
                            step="0.01"
                            required
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        />
                        <Input
                            label="Current Stock"
                            type="number"
                            required
                            value={formData.stock}
                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                            disabled={!!editingItem} // Disable stock edit directly, should be updated via purchases/sales
                            title={!!editingItem ? "Stock should be updated via Purchases or Sales" : ""}
                        />
                        <Input
                            label="Reorder Level"
                            type="number"
                            required
                            value={formData.reorderLevel}
                            onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
                        />
                    </div>
                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancel</Button>
                        <Button type="submit" variant="primary">Save Item</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Inventory;
``

## src\pages\Login.jsx

``jsx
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
``

## src\pages\Pages.css

``css
/* src/pages/Pages.css */

/* Login Page */
.login-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-gray-900);
    background-image:
        radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
        radial-gradient(circle at 90% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
    padding: var(--spacing-lg);
}

.login-wrapper {
    width: 100%;
    max-width: 440px;
    animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.login-brand {
    text-align: center;
    margin-bottom: var(--spacing-xl);
}

.login-logo {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 80px;
    height: 80px;
    border-radius: var(--radius-xl);
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
    box-shadow: 0 10px 30px -5px rgba(99, 102, 241, 0.5), inset 0 2px 10px rgba(255,255,255,0.3);
    margin-bottom: var(--spacing-md);
    color: white;
}

.login-brand h1 {
    font-size: 2.25rem;
    font-weight: 700;
    color: white;
    margin-bottom: 8px;
    letter-spacing: -0.02em;
}

.login-brand p {
    color: var(--color-gray-400);
    font-size: 1.1rem;
}

.login-card {
    padding: var(--spacing-xl);
    background: rgba(19, 27, 47, 0.75);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.1);
    border-top: 1px solid rgba(255,255,255,0.2);
    box-shadow: 0 25px 40px -10px rgba(0,0,0,0.5), 0 0 100px rgba(99,102,241,0.1);
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
}

.login-error {
    padding: 12px 16px;
    background-color: var(--color-danger-bg);
    color: var(--color-danger-text);
    border-radius: var(--radius-md);
    border: 1px solid rgba(244, 63, 94, 0.2);
    font-size: 0.875rem;
    text-align: center;
    font-weight: 500;
}

.input-group-icon {
    position: relative;
}

.input-icon {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-gray-500);
    pointer-events: none;
    transition: color var(--transition-fast);
}

.input-group-icon input:focus + .input-icon, 
.input-group-icon input:not(:placeholder-shown) + .input-icon,
.input-group-icon:focus-within .input-icon {
    color: var(--color-primary);
}

.input-group-icon input {
    padding-left: 44px;
}

.login-hint {
    margin-top: var(--spacing-lg);
    text-align: center;
    font-size: 0.85rem;
    color: var(--color-gray-400);
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.05);
    padding: 16px;
    border-radius: var(--radius-md);
}

.login-hint p {
    margin-bottom: 6px;
}

.login-hint p:first-child {
    font-weight: 600;
    color: var(--color-gray-300);
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.75rem;
}

/* Dashboard Page */
.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
}

.stat-card {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);
    transition: all var(--transition-normal);
}

.stat-icon {
    width: 64px;
    height: 64px;
    border-radius: var(--radius-xl);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), 0 8px 16px rgba(0,0,0,0.2);
    position: relative;
    overflow: hidden;
}

.stat-icon::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
    z-index: 1;
}

.stat-icon > svg {
    z-index: 2;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
}

.stat-icon.primary {
    background: linear-gradient(135deg, #6366f1, #4f46e5);
    color: white;
    box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}

.stat-icon.success {
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3);
}

.stat-icon.warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
    box-shadow: 0 10px 20px rgba(245, 158, 11, 0.3);
}

.stat-icon.danger {
    background: linear-gradient(135deg, #f43f5e, #e11d48);
    color: white;
    box-shadow: 0 10px 20px rgba(244, 63, 94, 0.3);
}

.stat-content h3 {
    font-size: 0.95rem;
    color: var(--color-gray-400);
    font-weight: 500;
    margin-bottom: 6px;
    letter-spacing: 0.02em;
}

.stat-content p {
    font-size: 2rem;
    font-weight: 700;
    color: white;
    letter-spacing: -0.02em;
}

.dashboard-charts {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
}

@media (max-width: 1024px) {
    .dashboard-charts {
        grid-template-columns: 1fr;
    }
}

.chart-container {
    height: 320px;
    width: 100%;
}

/* Common Page Styles */
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-xl);
}

.page-title {
    font-size: 2rem;
    font-weight: 700;
    color: white;
    letter-spacing: -0.02em;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--spacing-lg);
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--spacing-md);
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    border-top: 1px solid var(--border-color);
}
``

## src\pages\Purchases.jsx

``jsx
import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, ArrowUpDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';

const Purchases = () => {
    const { purchases, addPurchase, updatePurchase, deletePurchase, suppliers, inventory, currentUser } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isNewItem, setIsNewItem] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

    const [formData, setFormData] = useState({
        supplierId: '',
        inventoryId: '',
        quantity: 1,
        unitCost: 0,
        newItemName: '',
        newItemCategory: '',
        newItemSKU: '',
        newItemPrice: 0,
        newItemReorderLevel: 5
    });

    const handleOpenModal = (purchase = null) => {
        if (purchase) {
            setEditingItem(purchase);
            setFormData({
                supplierId: purchase.supplierId,
                inventoryId: purchase.items[0].inventoryId,
                quantity: purchase.items[0].quantity,
                unitCost: purchase.items[0].unitCost,
                newItemName: '', newItemCategory: '', newItemSKU: '', newItemPrice: 0, newItemReorderLevel: 5
            });
            setIsNewItem(false);
        } else {
            setEditingItem(null);
            setFormData({
                supplierId: '', inventoryId: '', quantity: 1, unitCost: 0,
                newItemName: '', newItemCategory: '', newItemSKU: '', newItemPrice: 0, newItemReorderLevel: 5
            });
            setIsNewItem(false);
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.supplierId) return;
        if (!isNewItem && !formData.inventoryId) return;

        let purchaseItem = {
            quantity: Number(formData.quantity),
            unitCost: Number(formData.unitCost)
        };

        if (isNewItem) {
            purchaseItem.isNewItem = true;
            // Provide explicit initial properties needed for a new Item
            purchaseItem.newItemData = {
                name: formData.newItemName,
                category: formData.newItemCategory,
                sku: formData.newItemSKU,
                price: Number(formData.newItemPrice),
                reorderLevel: Number(formData.newItemReorderLevel)
            };
        } else {
            purchaseItem.inventoryId = formData.inventoryId;
        }

        const purchaseData = {
            supplierId: formData.supplierId,
            items: [purchaseItem],
            totalAmount: Number(formData.quantity) * Number(formData.unitCost)
        };

        if (editingItem) {
            updatePurchase(editingItem.id, purchaseData);
        } else {
            addPurchase(purchaseData);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this purchase record? It will remove the stock from inventory.')) {
            deletePurchase(id);
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const filteredAndSortedPurchases = useMemo(() => {
        let filtered = [...purchases];

        // Search
        if (searchTerm) {
            filtered = filtered.filter(purchase => {
                const supplierName = suppliers.find(s => s.id === purchase.supplierId)?.name?.toLowerCase() || '';
                const itemName = inventory.find(i => i.id === purchase.items[0]?.inventoryId)?.name?.toLowerCase() || '';
                return supplierName.includes(searchTerm.toLowerCase()) ||
                    itemName.includes(searchTerm.toLowerCase()) ||
                    purchase.id.toLowerCase().includes(searchTerm.toLowerCase());
            });
        }

        // Sort
        filtered.sort((a, b) => {
            if (sortConfig.key === 'date') return sortConfig.direction === 'asc' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date);
            if (sortConfig.key === 'supplierName') {
                const nameA = suppliers.find(s => s.id === a.supplierId)?.name || '';
                const nameB = suppliers.find(s => s.id === b.supplierId)?.name || '';
                return sortConfig.direction === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
            }
            if (sortConfig.key === 'itemName') {
                const nameA = inventory.find(i => i.id === a.items[0]?.inventoryId)?.name || '';
                const nameB = inventory.find(i => i.id === b.items[0]?.inventoryId)?.name || '';
                return sortConfig.direction === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
            }
            if (sortConfig.key === 'totalAmount') return sortConfig.direction === 'asc' ? Number(a.totalAmount) - Number(b.totalAmount) : Number(b.totalAmount) - Number(a.totalAmount);
            return 0;
        });

        return filtered;
    }, [purchases, suppliers, inventory, searchTerm, sortConfig]);

    const SortableHeader = ({ title, sortKey }) => (
        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }} onClick={() => handleSort(sortKey)}>
            {title}
            <ArrowUpDown size={14} style={{ marginLeft: '4px', color: sortConfig.key === sortKey ? 'var(--color-primary)' : 'var(--text-secondary)' }} />
        </div>
    );

    const columns = [
        { header: <SortableHeader title="Date" sortKey="date" />, render: (row) => new Date(row.date).toLocaleString() },
        { header: 'Purchase ID', accessor: 'id' },
        {
            header: <SortableHeader title="Supplier" sortKey="supplierName" />,
            render: (row) => suppliers.find(s => s.id === row.supplierId)?.name || 'Unknown'
        },
        {
            header: <SortableHeader title="Item" sortKey="itemName" />,
            render: (row) => inventory.find(i => i.id === row.items[0]?.inventoryId)?.name || 'Unknown'
        },
        { header: 'Quantity', render: (row) => row.items[0]?.quantity || 0 },
        { header: <SortableHeader title="Total Amount" sortKey="totalAmount" />, render: (row) => `â‚¹${Number(row.totalAmount || 0).toFixed(2)}` },
    ];

    columns.push({
        header: 'Actions',
        render: (row) => (
            <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="secondary" onClick={() => handleOpenModal(row)} style={{ padding: '6px' }} title="Edit">
                    <Edit2 size={16} />
                </Button>
                {currentUser?.role === 'admin' && (
                    <Button variant="danger" onClick={() => handleDelete(row.id)} style={{ padding: '6px' }} title="Delete">
                        <Trash2 size={16} />
                    </Button>
                )}
            </div>
        )
    });

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Purchases History</h1>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div className="input-group-icon" style={{ margin: 0 }}>
                        <Search size={18} className="input-icon" />
                        <input
                            type="text"
                            placeholder="Search suppier, item or ID..."
                            className="input-field"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '40px', minWidth: '250px' }}
                        />
                    </div>
                    <Button onClick={() => handleOpenModal()}>
                        <Plus size={18} />
                        New Purchase Order
                    </Button>
                </div>
            </div>

            <Card>
                <Table columns={columns} data={filteredAndSortedPurchases} />
            </Card>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingItem ? "Edit Purchase Order" : "Create Purchase Order"}>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Supplier</label>
                        <select
                            className="input-field"
                            required
                            value={formData.supplierId}
                            onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
                        >
                            <option value="">Select Supplier</option>
                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <input
                            type="checkbox"
                            id="isNewItemToggle"
                            checked={isNewItem}
                            onChange={(e) => {
                                setIsNewItem(e.target.checked);
                                if (!e.target.checked) {
                                    setFormData(prev => ({ ...prev, inventoryId: '' }));
                                }
                            }}
                            style={{ margin: 0, cursor: 'pointer' }}
                        />
                        <label htmlFor="isNewItemToggle" style={{ fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer' }}>
                            Create a new inventory item
                        </label>
                    </div>

                    {!isNewItem ? (
                        <div className="input-group">
                            <label className="input-label">Select Existing Item</label>
                            <select
                                className="input-field"
                                required={!isNewItem}
                                value={formData.inventoryId}
                                onChange={(e) => setFormData({ ...formData, inventoryId: e.target.value })}
                            >
                                <option value="">Select Item</option>
                                {inventory.map(i => <option key={i.id} value={i.id}>{i.name} (SKU: {i.sku})</option>)}
                            </select>
                        </div>
                    ) : (
                        <div className="card" style={{ padding: '16px', marginBottom: '16px', backgroundColor: 'var(--color-gray-50)' }}>
                            <h4 style={{ marginBottom: '12px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>New Item Details</h4>
                            <div className="form-grid">
                                <Input
                                    label="Product Name"
                                    required={isNewItem}
                                    value={formData.newItemName}
                                    onChange={(e) => setFormData({ ...formData, newItemName: e.target.value })}
                                />
                                <Input
                                    label="SKU"
                                    required={isNewItem}
                                    value={formData.newItemSKU}
                                    onChange={(e) => setFormData({ ...formData, newItemSKU: e.target.value })}
                                />
                                <Input
                                    label="Category"
                                    required={isNewItem}
                                    value={formData.newItemCategory}
                                    onChange={(e) => setFormData({ ...formData, newItemCategory: e.target.value })}
                                />
                                <Input
                                    label="Selling Price (â‚¹)"
                                    type="number"
                                    step="0.01"
                                    required={isNewItem}
                                    value={formData.newItemPrice}
                                    onChange={(e) => setFormData({ ...formData, newItemPrice: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <div className="form-grid">
                        <Input
                            label="Quantity"
                            type="number"
                            min="1"
                            required
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        />
                        <Input
                            label="Unit Cost (â‚¹)"
                            type="number"
                            step="0.01"
                            min="0"
                            required
                            value={formData.unitCost}
                            onChange={(e) => setFormData({ ...formData, unitCost: e.target.value })}
                        />
                    </div>

                    <div className="input-group" style={{ marginTop: '16px' }}>
                        <label className="input-label">Total Amount:</label>
                        <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                            â‚¹{(Number(formData.quantity) * Number(formData.unitCost)).toFixed(2)}
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancel</Button>
                        <Button type="submit" variant="primary">{editingItem ? "Update Purchase" : "Confirm Purchase"}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Purchases;
``

## src\pages\Reports.jsx

``jsx
import React, { useMemo } from 'react';
import { Download, FileBox, TrendingUp, IndianRupee } from 'lucide-react';
import * as XLSX from 'xlsx';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';

const Reports = () => {
    const { sales, purchases, inventory, suppliers, customers } = useAppContext();

    const stats = useMemo(() => {
        const totalSales = sales.reduce((sum, sale) => sum + Number(sale.totalAmount || 0), 0);
        const totalPurchases = purchases.reduce((sum, purchase) => sum + Number(purchase.totalAmount || 0), 0);

        // Most sold items
        const itemSales = {};
        sales.forEach(sale => {
            sale.items.forEach(item => {
                if (!itemSales[item.inventoryId]) {
                    itemSales[item.inventoryId] = { quantity: 0, revenue: 0 };
                }
                itemSales[item.inventoryId].quantity += Number(item.quantity || 0);
                itemSales[item.inventoryId].revenue += (Number(item.quantity || 0) * Number(item.price || 0));
            });
        });

        const topSellingItems = Object.entries(itemSales)
            .map(([id, data]) => ({
                id,
                name: inventory.find(i => i.id === id)?.name || 'Unknown',
                ...data
            }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 5);

        return { totalSales, totalPurchases, profit: totalSales - totalPurchases, topSellingItems };
    }, [sales, purchases, inventory]);

    const exportToExcel = (data, filename, sheetName) => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        XLSX.writeFile(workbook, `${filename}.xlsx`);
    };

    const exportSales = () => {
        const data = sales.map(s => {
            const cust = customers?.find(c => c.id === s.customerId);
            return {
                'Date': new Date(s.date).toLocaleString(),
                'Sale ID': s.id,
                'Customer Name': cust ? cust.name : 'Walk-in',
                'Contact Number': cust && cust.contactNumber ? cust.contactNumber : 'N/A',
                'Item Name': inventory.find(i => i.id === s.items[0]?.inventoryId)?.name || 'Unknown',
                'Quantity': s.items[0]?.quantity || 0,
                'Total Amount (â‚¹)': s.totalAmount
            };
        });
        exportToExcel(data, 'Sales_Report', 'Sales');
    };

    const exportPurchases = () => {
        const data = purchases.map(p => ({
            'Date': new Date(p.date).toLocaleString(),
            'Purchase ID': p.id,
            'Supplier': suppliers.find(s => s.id === p.supplierId)?.name || 'Unknown',
            'Item Name': inventory.find(i => i.id === p.items[0]?.inventoryId)?.name || 'Unknown',
            'Quantity': p.items[0]?.quantity || 0,
            'Total Amount (â‚¹)': p.totalAmount
        }));
        exportToExcel(data, 'Purchases_Report', 'Purchases');
    };

    const exportInventory = () => {
        const data = inventory.map(i => ({
            'SKU': i.sku,
            'Product Name': i.name,
            'Category': i.category,
            'Current Stock': i.stock,
            'Price (â‚¹)': i.price,
            'Status': i.stock <= i.reorderLevel ? 'Low Stock' : 'In Stock'
        }));
        exportToExcel(data, 'Inventory_Report', 'Inventory');
    };

    const topItemsColumns = [
        { header: 'Product Name', accessor: 'name' },
        { header: 'Units Sold', accessor: 'quantity' },
        { header: 'Revenue Generated', render: (row) => `â‚¹${Number(row.revenue || 0).toFixed(2)}` },
    ];

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Reports & Analytics</h1>
            </div>

            <div className="dashboard-grid">
                <Card>
                    <div className="stat-card">
                        <div className="stat-icon success">
                            <TrendingUp size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Total Revenue</h3>
                            <p>â‚¹{Number(stats.totalSales || 0).toLocaleString()}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="stat-card">
                        <div className="stat-icon primary">
                            <FileBox size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Total Expenses</h3>
                            <p>â‚¹{Number(stats.totalPurchases || 0).toLocaleString()}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="stat-card">
                        <div className="stat-icon warning">
                            <IndianRupee size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Net Profit</h3>
                            <p style={{ color: stats.profit >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                                â‚¹{Number(stats.profit || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                <Card title="Top Selling Products">
                    <Table columns={topItemsColumns} data={stats.topSellingItems} />
                </Card>

                <Card title="Data Exports">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            Download your business data in Excel format for further analysis or record keeping.
                        </p>
                        <Button onClick={exportSales} style={{ justifyContent: 'flex-start' }}>
                            <Download size={18} /> Export Sales Data
                        </Button>
                        <Button onClick={exportPurchases} style={{ justifyContent: 'flex-start' }}>
                            <Download size={18} /> Export Purchase Data
                        </Button>
                        <Button onClick={exportInventory} style={{ justifyContent: 'flex-start' }}>
                            <Download size={18} /> Export Current Inventory
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Reports;
``

## src\pages\Sales.jsx

``jsx
import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, ArrowUpDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';

const Sales = () => {
    const { sales, addSale, updateSale, deleteSale, inventory, customers, currentUser } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

    const [formData, setFormData] = useState({
        customerId: '',
        newCustomerName: '',
        newCustomerPhone: '',
        inventoryId: '',
        quantity: 1,
        price: 0
    });

    const handleOpenModal = (sale = null) => {
        if (sale) {
            setEditingItem(sale);
            setFormData({
                customerId: sale.customerId || '',
                newCustomerName: '',
                newCustomerPhone: '',
                inventoryId: sale.items[0].inventoryId,
                quantity: sale.items[0].quantity,
                price: sale.items[0].price
            });
        } else {
            setEditingItem(null);
            setFormData({ customerId: '', newCustomerName: '', newCustomerPhone: '', inventoryId: '', quantity: 1, price: 0 });
        }
        setError('');
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleItemSelect = (e) => {
        const id = e.target.value;
        const item = inventory.find(i => i.id === id);
        setFormData({
            ...formData,
            inventoryId: id,
            price: item ? item.price : 0
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.inventoryId) return;

        const item = inventory.find(i => i.id === formData.inventoryId);
        if (!item) return;

        // Calculate available stock based on if we are editing
        let availableStock = item.stock;
        if (editingItem && editingItem.items[0].inventoryId === formData.inventoryId) {
            availableStock += editingItem.items[0].quantity; // Add back the original amount for checking
        }

        if (availableStock < Number(formData.quantity)) {
            setError(`Insufficient stock! Only ${availableStock} left.`);
            return;
        }

        const saleData = {
            customerId: formData.customerId === 'new' ? null : (formData.customerId || null),
            newCustomerData: formData.customerId === 'new' ? { name: formData.newCustomerName, phone: formData.newCustomerPhone } : null,
            items: [{
                inventoryId: formData.inventoryId,
                quantity: Number(formData.quantity),
                price: Number(formData.price)
            }],
            totalAmount: Number(formData.quantity) * Number(formData.price)
        };

        if (editingItem) {
            updateSale(editingItem.id, saleData);
        } else {
            addSale(saleData);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this sale record? It will restore the inventory stock.')) {
            deleteSale(id);
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const filteredAndSortedSales = useMemo(() => {
        let filtered = [...sales];

        // Search
        if (searchTerm) {
            filtered = filtered.filter(sale => {
                const itemName = inventory.find(i => i.id === sale.items[0]?.inventoryId)?.name?.toLowerCase() || '';
                return itemName.includes(searchTerm.toLowerCase()) || sale.id.toLowerCase().includes(searchTerm.toLowerCase());
            });
        }

        // Sort
        filtered.sort((a, b) => {
            if (sortConfig.key === 'date') {
                return sortConfig.direction === 'asc'
                    ? new Date(a.date) - new Date(b.date)
                    : new Date(b.date) - new Date(a.date);
            }
            if (sortConfig.key === 'itemName') {
                const nameA = inventory.find(i => i.id === a.items[0]?.inventoryId)?.name || '';
                const nameB = inventory.find(i => i.id === b.items[0]?.inventoryId)?.name || '';
                return sortConfig.direction === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
            }
            if (sortConfig.key === 'totalAmount') {
                return sortConfig.direction === 'asc'
                    ? Number(a.totalAmount) - Number(b.totalAmount)
                    : Number(b.totalAmount) - Number(a.totalAmount);
            }
            return 0;
        });

        return filtered;
    }, [sales, inventory, searchTerm, sortConfig]);

    const SortableHeader = ({ title, sortKey }) => (
        <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }} onClick={() => handleSort(sortKey)}>
            {title}
            <ArrowUpDown size={14} style={{ marginLeft: '4px', color: sortConfig.key === sortKey ? 'var(--color-primary)' : 'var(--text-secondary)' }} />
        </div>
    );

    const columns = [
        { header: <SortableHeader title="Date" sortKey="date" />, render: (row) => new Date(row.date).toLocaleString() },
        { header: 'Sale ID', accessor: 'id' },
        {
            header: 'Customer',
            render: (row) => {
                if (!row.customerId) return <span style={{ color: 'var(--text-secondary)' }}>Walk-in / None</span>;
                const cust = customers.find(c => c.id === row.customerId);
                return cust ? `${cust.name}` : 'Unknown';
            }
        },
        {
            header: <SortableHeader title="Item" sortKey="itemName" />,
            render: (row) => inventory.find(i => i.id === row.items[0]?.inventoryId)?.name || 'Unknown'
        },
        { header: 'Quantity', render: (row) => row.items[0]?.quantity || 0 },
        { header: 'Unit Price', render: (row) => `â‚¹${Number(row.items[0]?.price || 0).toFixed(2)}` },
        { header: <SortableHeader title="Total Revenue" sortKey="totalAmount" />, render: (row) => `â‚¹${Number(row.totalAmount || 0).toFixed(2)}` },
    ];

    columns.push({
        header: 'Actions',
        render: (row) => (
            <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="secondary" onClick={() => handleOpenModal(row)} style={{ padding: '6px' }} title="Edit">
                    <Edit2 size={16} />
                </Button>
                {currentUser?.role === 'admin' && (
                    <Button variant="danger" onClick={() => handleDelete(row.id)} style={{ padding: '6px' }} title="Delete">
                        <Trash2 size={16} />
                    </Button>
                )}
            </div>
        )
    });

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Sales History</h1>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div className="input-group-icon" style={{ margin: 0 }}>
                        <Search size={18} className="input-icon" />
                        <input
                            type="text"
                            placeholder="Search item or ID..."
                            className="input-field"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '40px', minWidth: '250px' }}
                        />
                    </div>
                    <Button onClick={() => handleOpenModal()}>
                        <Plus size={18} />
                        Record New Sale
                    </Button>
                </div>
            </div>

            <Card>
                <Table columns={columns} data={filteredAndSortedSales} />
            </Card>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingItem ? "Edit Sale Record" : "Record Sale"}>
                <form onSubmit={handleSubmit}>
                    {error && <div className="login-error" style={{ marginBottom: '16px' }}>{error}</div>}

                    <div className="input-group">
                        <label className="input-label">Customer</label>
                        <select
                            className="input-field"
                            value={formData.customerId}
                            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                        >
                            <option value="">Walk-in Customer / None</option>
                            <option value="new">+ Add New Customer</option>
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.name} ({c.contactNumber || 'No Contact'})</option>
                            ))}
                        </select>
                    </div>

                    {formData.customerId === 'new' && (
                        <div className="form-grid" style={{ marginBottom: '16px' }}>
                            <Input
                                label="New Customer Name"
                                required
                                value={formData.newCustomerName}
                                onChange={(e) => setFormData({ ...formData, newCustomerName: e.target.value })}
                            />
                            <Input
                                label="New Customer Phone (Optional)"
                                value={formData.newCustomerPhone}
                                onChange={(e) => setFormData({ ...formData, newCustomerPhone: e.target.value })}
                            />
                        </div>
                    )}

                    <div className="input-group">
                        <label className="input-label">Inventory Item</label>
                        <select
                            className="input-field"
                            required
                            value={formData.inventoryId}
                            onChange={handleItemSelect}
                        >
                            <option value="">Select Item to Sell</option>
                            {inventory.filter(i => i.stock > 0).map(i => (
                                <option key={i.id} value={i.id}>
                                    {i.name} (In stock: {i.stock})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-grid">
                        <Input
                            label="Quantity"
                            type="number"
                            min="1"
                            required
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        />
                        <Input
                            label="Selling Price (â‚¹)"
                            type="number"
                            step="0.01"
                            min="0"
                            required
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        />
                    </div>

                    <div className="input-group" style={{ marginTop: '16px' }}>
                        <label className="input-label">Total Revenue:</label>
                        <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-success)' }}>
                            â‚¹{(Number(formData.quantity) * Number(formData.price)).toFixed(2)}
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancel</Button>
                        <Button type="submit" variant="primary">{editingItem ? "Update Sale" : "Confirm Sale"}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Sales;
``

## src\pages\StaffManagement.jsx

``jsx
import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';

const StaffManagement = () => {
    const { users, addUser, updateUser, deleteUser, currentUser } = useAppContext();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '', username: '', password: '', role: 'staff'
    });

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData(item);
        } else {
            setEditingItem(null);
            setFormData({ name: '', username: '', password: '', role: 'staff' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingItem) {
            updateUser(editingItem.id, formData);
        } else {
            addUser(formData);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (id === currentUser.id) {
            alert("You cannot delete your own account.");
            return;
        }
        if (window.confirm('Are you sure you want to delete this user?')) {
            deleteUser(id);
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Username', accessor: 'username' },
        {
            header: 'Role',
            render: (row) => (
                <span className={`badge ${row.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>
                    {row.role.toUpperCase()}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="secondary" onClick={() => handleOpenModal(row)} style={{ padding: '6px' }} title="Edit">
                        <Edit2 size={16} />
                    </Button>
                    <Button
                        variant="danger"
                        onClick={() => handleDelete(row.id)}
                        style={{ padding: '6px' }}
                        title="Delete"
                        disabled={row.id === currentUser.id}
                    >
                        <Trash2 size={16} />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Staff Management</h1>
                <Button onClick={() => handleOpenModal()}>
                    <Plus size={18} />
                    Add User
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={users} />
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingItem ? 'Edit User' : 'Add New User'}
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <Input
                            label="Full Name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <Input
                            label="Username"
                            required
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                        <Input
                            label="Password"
                            type="password"
                            required={!editingItem}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder={editingItem ? "Leave blank to keep unchanged" : ""}
                        />

                        <div className="input-group">
                            <label className="input-label">Role</label>
                            <select
                                className="input-field"
                                required
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option value="staff">Staff</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>
                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancel</Button>
                        <Button type="submit" variant="primary">Save User</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default StaffManagement;
``

## src\pages\Suppliers.jsx

``jsx
import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';

const Suppliers = () => {
    const { suppliers, addSupplier, updateSupplier, deleteSupplier, currentUser } = useAppContext();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '', contactPerson: '', email: '', phone: ''
    });

    const handleOpenModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData(item);
        } else {
            setEditingItem(null);
            setFormData({ name: '', contactPerson: '', email: '', phone: '' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingItem) {
            updateSupplier(editingItem.id, formData);
        } else {
            addSupplier(formData);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this supplier?')) {
            deleteSupplier(id);
        }
    };

    const columns = [
        { header: 'Company Name', accessor: 'name' },
        { header: 'Contact Person', accessor: 'contactPerson' },
        { header: 'Email', accessor: 'email' },
        { header: 'Phone', accessor: 'phone' },
        {
            header: 'Actions',
            render: (row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button variant="secondary" onClick={() => handleOpenModal(row)} style={{ padding: '6px' }} title="Edit">
                        <Edit2 size={16} />
                    </Button>
                    {currentUser?.role === 'admin' && (
                        <Button variant="danger" onClick={() => handleDelete(row.id)} style={{ padding: '6px' }} title="Delete">
                            <Trash2 size={16} />
                        </Button>
                    )}
                </div>
            )
        }
    ];

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Suppliers</h1>
                <Button onClick={() => handleOpenModal()}>
                    <Plus size={18} />
                    Add Supplier
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={suppliers} />
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingItem ? 'Edit Supplier' : 'Add New Supplier'}
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <Input
                            label="Company Name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <Input
                            label="Contact Person"
                            required
                            value={formData.contactPerson}
                            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <Input
                            label="Phone Number"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div className="modal-actions">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancel</Button>
                        <Button type="submit" variant="primary">Save Supplier</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Suppliers;
``

## src\App.css

``css
.App {
  text-align: center;
}

.App-logo {
  height: 40vmin;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .App-logo {
    animation: App-logo-spin infinite 20s linear;
  }
}

.App-header {
  background-color: #282c34;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
}

.App-link {
  color: #61dafb;
}

@keyframes App-logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
``

## src\App.js

``js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
// Using placeholders for now, will create these pages next
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Purchases from './pages/Purchases';
import Sales from './pages/Sales';
import Suppliers from './pages/Suppliers';
import Reports from './pages/Reports';
import StaffManagement from './pages/StaffManagement';
import { useAppContext } from './context/AppContext';

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin }) => {
  const { currentUser } = useAppContext();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
        <Route path="/purchases" element={<ProtectedRoute><Purchases /></ProtectedRoute>} />
        <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
        <Route path="/suppliers" element={<ProtectedRoute><Suppliers /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />

        {/* Admin Only Route */}
        <Route path="/staff" element={<ProtectedRoute requireAdmin={true}><StaffManagement /></ProtectedRoute>} />

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

``

## src\App.test.js

``js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
``

## src\index.css

``css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

:root {
  /* Colors - Premium Sleek Dark Palette */
  --color-primary: #6366f1; /* Indigo 500 */
  --color-primary-hover: #4f46e5; /* Indigo 600 */
  --color-primary-light: rgba(99, 102, 241, 0.15); /* Translucent Indigo */

  --color-success: #10b981; /* Emerald 500 */
  --color-success-bg: rgba(16, 185, 129, 0.15); /* Translucent Emerald */
  --color-success-text: #34d399; /* Emerald 400 */

  --color-warning: #f59e0b; /* Amber 500 */
  --color-warning-bg: rgba(245, 158, 11, 0.15); /* Translucent Amber */
  --color-warning-text: #fbbf24; /* Amber 400 */

  --color-danger: #f43f5e; /* Rose 500 */
  --color-danger-bg: rgba(244, 63, 94, 0.15); /* Translucent Rose */
  --color-danger-text: #fb7185; /* Rose 400 */

  /* Neutral scale - Midnight Black Base */
  --color-gray-50: #f8fafc;
  --color-gray-100: #f1f5f9;
  --color-gray-200: #e2e8f0;
  --color-gray-300: #cbd5e1;
  --color-gray-400: #94a3b8;
  --color-gray-500: #64748b;
  --color-gray-600: #475569;
  --color-gray-700: #334155;
  --color-gray-800: #1e293b;
  --color-gray-850: #131B2F; /* Card surface */
  --color-gray-900: #0B0F19; /* App Bg */

  /* Theme variables (Premium Dark Glass) */
  --bg-main: var(--color-gray-900);
  --bg-surface: rgba(19, 27, 47, 0.75);
  --bg-surface-solid: var(--color-gray-850);
  --text-primary: #ffffff;
  --text-secondary: var(--color-gray-400);
  --border-color: rgba(255, 255, 255, 0.08);

  /* Layout & Spacing */
  --sidebar-width: 270px;
  --header-height: 72px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;

  /* Premium Shadows & Glass Effects */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.5);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.6), 0 8px 10px -6px rgba(0, 0, 0, 0.6);
  --shadow-glow: 0 0 15px rgba(99, 102, 241, 0.35); /* Indigo glow */
  --glass-bg: rgba(19, 27, 47, 0.6);

  /* Typography */
  --font-family-base: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

  /* Radii */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-pill: 9999px;

  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce: 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family-base);
  background-color: var(--bg-main);
  background-image: 
    radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 40%),
    radial-gradient(circle at 90% 80%, rgba(16, 185, 129, 0.05) 0%, transparent 40%),
    radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%);
  background-attachment: fixed;
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
  letter-spacing: -0.01em;
}

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
}

input,
textarea,
select {
  font-family: inherit;
}

a {
  text-decoration: none;
  color: inherit;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-main);
}

::-webkit-scrollbar-thumb {
  background: var(--color-gray-700);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-gray-600);
}
``

## src\index.js

``js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AppProvider } from './context/AppContext';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
);

reportWebVitals();

``

## src\reportWebVitals.js

``js
const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
``

## src\setupTests.js

``js
// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
``

## backend\server.js

``js

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'trinity_hardware_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test DB Connection
pool.getConnection()
    .then((conn) => {
        console.log('Successfully connected to MySQL Database!');
        conn.release();
    })
    .catch((err) => {
        console.error('Error connecting to MySQL Database:', err.message);
    });

// --------------------------------------------------------------------------
// API ENDPOINTS
// --------------------------------------------------------------------------

// --- USERS ---
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/users', async (req, res) => {
    const { id, username, password, role, name } = req.body;
    try {
        await pool.query('INSERT INTO users (id, username, password, role, name) VALUES (?, ?, ?, ?, ?)',
            [id, username, password, role, name]);
        res.status(201).json({ message: 'User created' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/users/:id', async (req, res) => {
    const { username, password, role, name } = req.body;
    try {
        await pool.query('UPDATE users SET username=?, password=?, role=?, name=? WHERE id=?',
            [username, password, role, name, req.params.id]);
        res.json({ message: 'User updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM users WHERE id=?', [req.params.id]);
        res.json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- INVENTORY ---
app.get('/api/inventory', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM inventory');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/inventory', async (req, res) => {
    const { id, name, category, sku, stock, price, reorderLevel } = req.body;
    try {
        await pool.query('INSERT INTO inventory (id, name, category, sku, stock, price, reorderLevel) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, name, category, sku, stock, price, reorderLevel]);
        res.status(201).json({ message: 'Inventory item created' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/inventory/:id', async (req, res) => {
    const { name, category, sku, stock, price, reorderLevel } = req.body;
    try {
        await pool.query('UPDATE inventory SET name=?, category=?, sku=?, stock=?, price=?, reorderLevel=? WHERE id=?',
            [name, category, sku, stock, price, reorderLevel, req.params.id]);
        res.json({ message: 'Inventory item updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/inventory/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM inventory WHERE id=?', [req.params.id]);
        res.json({ message: 'Inventory item deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- SUPPLIERS ---
app.get('/api/suppliers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM suppliers');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/suppliers', async (req, res) => {
    const { id, name, contactPerson, email, phone, address } = req.body;
    try {
        await pool.query('INSERT INTO suppliers (id, name, contactPerson, email, phone, address) VALUES (?, ?, ?, ?, ?, ?)',
            [id, name, contactPerson, email, phone, address]);
        res.status(201).json({ message: 'Supplier created' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/suppliers/:id', async (req, res) => {
    const { name, contactPerson, email, phone, address } = req.body;
    try {
        await pool.query('UPDATE suppliers SET name=?, contactPerson=?, email=?, phone=?, address=? WHERE id=?',
            [name, contactPerson, email, phone, address, req.params.id]);
        res.json({ message: 'Supplier updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/suppliers/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM suppliers WHERE id=?', [req.params.id]);
        res.json({ message: 'Supplier deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- CUSTOMERS ---
app.get('/api/customers', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM customers');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/customers', async (req, res) => {
    const { id, name, contactNumber, email, address } = req.body;
    try {
        await pool.query('INSERT INTO customers (id, name, contactNumber, email, address) VALUES (?, ?, ?, ?, ?)',
            [id, name, contactNumber, email, address]);
        res.status(201).json({ message: 'Customer created' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/customers/:id', async (req, res) => {
    const { name, contactNumber, email, address } = req.body;
    try {
        await pool.query('UPDATE customers SET name=?, contactNumber=?, email=?, address=? WHERE id=?',
            [name, contactNumber, email, address, req.params.id]);
        res.json({ message: 'Customer updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/customers/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM customers WHERE id=?', [req.params.id]);
        res.json({ message: 'Customer deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- PURCHASES ---
app.get('/api/purchases', async (req, res) => {
    try {
        const [purchases] = await pool.query('SELECT * FROM purchases');
        const [purchaseItems] = await pool.query('SELECT * FROM purchase_items');

        // Assemble items back into purchases
        const purchasesWithItems = purchases.map(p => ({
            ...p,
            items: purchaseItems.filter(i => i.purchaseId === p.id)
        }));

        res.json(purchasesWithItems);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/purchases', async (req, res) => {
    const { id, supplierId, totalAmount, date, items, newInventoryItems = [] } = req.body;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Create any brand new inventory items
        for (const item of newInventoryItems) {
            await connection.query('INSERT INTO inventory (id, name, category, sku, stock, price, reorderLevel) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [item.id, item.name, item.category, item.sku, item.stock, item.price, item.reorderLevel]);
        }

        // 2. Insert purchase record
        await connection.query('INSERT INTO purchases (id, supplierId, totalAmount, date) VALUES (?, ?, ?, ?)',
            [id, supplierId, totalAmount, date]);

        // 3. Insert purchase items and update inventory stock
        for (const item of items) {
            await connection.query('INSERT INTO purchase_items (purchaseId, inventoryId, quantity, unitCost) VALUES (?, ?, ?, ?)',
                [id, item.inventoryId, item.quantity, item.unitCost]);

            // Only update stock if it's an existing item, new items already have their initial stock
            if (!newInventoryItems.find(n => n.id === item.inventoryId)) {
                await connection.query('UPDATE inventory SET stock = stock + ? WHERE id=?', [item.quantity, item.inventoryId]);
            }
        }

        await connection.commit();
        res.status(201).json({ message: 'Purchase recorded' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

app.delete('/api/purchases/:id', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Get purchase items to revert inventory
        const [items] = await connection.query('SELECT * FROM purchase_items WHERE purchaseId=?', [req.params.id]);
        for (const item of items) {
            await connection.query('UPDATE inventory SET stock = stock - ? WHERE id=?', [item.quantity, item.inventoryId]);
        }

        // 2. Delete purchase (purchase_items will cascaded delete)
        await connection.query('DELETE FROM purchases WHERE id=?', [req.params.id]);

        await connection.commit();
        res.json({ message: 'Purchase deleted' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

// --- SALES ---
app.get('/api/sales', async (req, res) => {
    try {
        const [sales] = await pool.query('SELECT * FROM sales');
        const [saleItems] = await pool.query('SELECT * FROM sale_items');

        // Assemble items back into sales
        const salesWithItems = sales.map(s => ({
            ...s,
            items: saleItems.filter(i => i.saleId === s.id)
        }));

        res.json(salesWithItems);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/sales', async (req, res) => {
    const { id, customerId, totalAmount, date, items } = req.body;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Insert sale record
        await connection.query('INSERT INTO sales (id, customerId, totalAmount, date) VALUES (?, ?, ?, ?)',
            [id, customerId || null, totalAmount, date]);

        // 2. Insert sale items and decrease inventory stock
        for (const item of items) {
            await connection.query('INSERT INTO sale_items (saleId, inventoryId, quantity, price) VALUES (?, ?, ?, ?)',
                [id, item.inventoryId, item.quantity, item.price]);

            await connection.query('UPDATE inventory SET stock = stock - ? WHERE id=?', [item.quantity, item.inventoryId]);
        }

        await connection.commit();
        res.status(201).json({ message: 'Sale recorded' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

app.delete('/api/sales/:id', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Get sale items to revert inventory
        const [items] = await connection.query('SELECT * FROM sale_items WHERE saleId=?', [req.params.id]);
        for (const item of items) {
            await connection.query('UPDATE inventory SET stock = stock + ? WHERE id=?', [item.quantity, item.inventoryId]);
        }

        // 2. Delete sale (sale_items will cascaded delete)
        await connection.query('DELETE FROM sales WHERE id=?', [req.params.id]);

        await connection.commit();
        res.json({ message: 'Sale deleted' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

``

## schema.sql

``sql

-- phpMyAdmin SQL Dump
-- Database: `trinity_hardware_db`

CREATE DATABASE IF NOT EXISTS `trinity_hardware_db`;
USE `trinity_hardware_db`;

-- --------------------------------------------------------

-- Table structure for table `users`
CREATE TABLE IF NOT EXISTS `users` (
  `id` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','staff') NOT NULL,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin and staff
INSERT IGNORE INTO `users` (`id`, `username`, `password`, `role`, `name`) VALUES
('u1', 'admin', 'password123', 'admin', 'Admin User'),
('u2', 'staff1', 'password123', 'staff', 'John Doe');

-- --------------------------------------------------------

-- Table structure for table `inventory`
CREATE TABLE IF NOT EXISTS `inventory` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `category` varchar(50) NOT NULL,
  `sku` varchar(50) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `reorderLevel` int(11) NOT NULL DEFAULT 5,
  PRIMARY KEY (`id`),
  UNIQUE KEY `sku` (`sku`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert initial inventory
INSERT IGNORE INTO `inventory` (`id`, `name`, `category`, `sku`, `stock`, `price`, `reorderLevel`) VALUES
('i1', 'Laptop Pro', 'Electronics', 'LAP-001', 45, 1200.00, 10),
('i2', 'Wireless Mouse', 'Accessories', 'MOU-002', 120, 25.00, 20),
('i3', 'Office Chair', 'Furniture', 'CHR-003', 15, 150.00, 5);

-- --------------------------------------------------------

-- Table structure for table `suppliers`
CREATE TABLE IF NOT EXISTS `suppliers` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default suppliers
INSERT IGNORE INTO `suppliers` (`id`, `name`, `contactPerson`, `email`, `phone`, `address`) VALUES
('s1', 'TechSource Solutions', 'Jane Smith', 'jane@techsource.com', '555-0101', '123 Tech Blvd, Silicon Valley, CA'),
('s2', 'Office Furnishings Inc', 'Mike Johnson', 'mike@officefurnishings.com', '555-0202', '456 Business Pkwy, Chicago, IL');

-- --------------------------------------------------------

-- Table structure for table `customers`
CREATE TABLE IF NOT EXISTS `customers` (
  `id` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `contactNumber` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default customers
INSERT IGNORE INTO `customers` (`id`, `name`, `contactNumber`, `email`, `address`) VALUES
('c1', 'Acme Corp', '555-1234', 'contact@acmecorp.com', '123 Main St, Anytown'),
('c2', 'Globex Corporation', '555-5678', 'info@globex.com', '456 Business Rd, Springfield');

-- --------------------------------------------------------

-- Table structure for table `purchases`
CREATE TABLE IF NOT EXISTS `purchases` (
  `id` varchar(50) NOT NULL,
  `supplierId` varchar(50) NOT NULL,
  `totalAmount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `date` datetime NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`supplierId`) REFERENCES `suppliers`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for table `purchase_items`
CREATE TABLE IF NOT EXISTS `purchase_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `purchaseId` varchar(50) NOT NULL,
  `inventoryId` varchar(50) NOT NULL,
  `quantity` int(11) NOT NULL,
  `unitCost` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`purchaseId`) REFERENCES `purchases`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`inventoryId`) REFERENCES `inventory`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

-- Table structure for table `sales`
CREATE TABLE IF NOT EXISTS `sales` (
  `id` varchar(50) NOT NULL,
  `customerId` varchar(50) DEFAULT NULL,
  `totalAmount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `date` datetime NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for table `sale_items`
CREATE TABLE IF NOT EXISTS `sale_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `saleId` varchar(50) NOT NULL,
  `inventoryId` varchar(50) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`saleId`) REFERENCES `sales`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`inventoryId`) REFERENCES `inventory`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

``

