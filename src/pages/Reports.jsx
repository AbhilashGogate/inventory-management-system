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
                'Total Amount (₹)': s.totalAmount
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
            'Total Amount (₹)': p.totalAmount
        }));
        exportToExcel(data, 'Purchases_Report', 'Purchases');
    };

    const exportInventory = () => {
        const data = inventory.map(i => ({
            'SKU': i.sku,
            'Product Name': i.name,
            'Category': i.category,
            'Current Stock': i.stock,
            'Price (₹)': i.price,
            'Status': i.stock <= i.reorderLevel ? 'Low Stock' : 'In Stock'
        }));
        exportToExcel(data, 'Inventory_Report', 'Inventory');
    };

    const topItemsColumns = [
        { header: 'Product Name', accessor: 'name' },
        { header: 'Units Sold', accessor: 'quantity' },
        { header: 'Revenue Generated', render: (row) => `₹${Number(row.revenue || 0).toFixed(2)}` },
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
                            <p>₹{Number(stats.totalSales || 0).toLocaleString()}</p>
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
                            <p>₹{Number(stats.totalPurchases || 0).toLocaleString()}</p>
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
                                ₹{Number(stats.profit || 0).toLocaleString()}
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
