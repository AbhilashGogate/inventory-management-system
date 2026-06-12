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
