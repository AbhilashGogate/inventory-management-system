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
