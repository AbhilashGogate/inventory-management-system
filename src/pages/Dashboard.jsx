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
                            <p>₹{Number(stats.totalSales || 0).toLocaleString()}</p>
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
                                ₹{Number(stats.profit || 0).toLocaleString()}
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
