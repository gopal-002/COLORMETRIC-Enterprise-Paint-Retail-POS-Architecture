const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// 1. DATABASE CONNECTION
mongoose.connect('mongodb://127.0.0.1:27017/paintShopDB')
    .then(() => console.log("✅ Connected to MongoDB Successfully!"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 2. UPDATED DATA SCHEMA
// We changed 'productName', 'qty', and 'price' into a single 'items' Array
const billSchema = new mongoose.Schema({
    billNo: String,
    date: String,
    items: [
        {
            productName: String,
            qty: Number,
            unit: String, // Stores "L" or "ml"
            price: Number
        }
    ],
    total: Number // The Grand Total of the entire bill
});

const Bill = mongoose.model('Bill', billSchema);

// 3. POST ROUTE: SAVE A NEW BILL
app.post('/api/save-bill', async (req, res) => {
    try {
        // req.body now contains the billNo, items array, total, and date
        const newBill = new Bill(req.body);
        await newBill.save();
        console.log("💾 Multi-item Bill Saved:", req.body.billNo);
        res.status(200).send({ message: "Success" });
    } catch (err) {
        console.error("Save Error:", err);
        res.status(500).send({ error: "Failed to save bill" });
    }
});

// 4. GET ROUTE: FETCH RECENT HISTORY
app.get('/api/get-bills', async (req, res) => {
    try {
        // .sort({ _id: -1 }) ensures the most recent bill appears at the top
        const bills = await Bill.find().sort({ _id: -1 }).limit(5);
        res.status(200).json(bills);
    } catch (err) {
        res.status(500).send({ error: "Failed to fetch bills" });
    }
});

// 5. SERVER START
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Royal Paints Backend running on http://localhost:${PORT}`);
});