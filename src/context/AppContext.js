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
