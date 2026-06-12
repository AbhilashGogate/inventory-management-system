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
