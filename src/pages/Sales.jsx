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
        { header: 'Unit Price', render: (row) => `₹${Number(row.items[0]?.price || 0).toFixed(2)}` },
        { header: <SortableHeader title="Total Revenue" sortKey="totalAmount" />, render: (row) => `₹${Number(row.totalAmount || 0).toFixed(2)}` },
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
                            label="Selling Price (₹)"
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
                            ₹{(Number(formData.quantity) * Number(formData.price)).toFixed(2)}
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
