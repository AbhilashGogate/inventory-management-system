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
        { header: 'Price', render: (row) => `₹${Number(row.price || 0).toFixed(2)}` },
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
                            label="Price (₹)"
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
