const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product'); 
const app = express();

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find(); // Fetch all products from MongoDB
        res.json(products);  // Send the products as JSON
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch products', error: err });
    }
});

app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
});
