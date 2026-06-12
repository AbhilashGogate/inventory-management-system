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
        { header: <SortableHeader title="Total Amount" sortKey="totalAmount" />, render: (row) => `₹${Number(row.totalAmount || 0).toFixed(2)}` },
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
                                    label="Selling Price (₹)"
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
                            label="Unit Cost (₹)"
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
                            ₹{(Number(formData.quantity) * Number(formData.unitCost)).toFixed(2)}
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
