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
