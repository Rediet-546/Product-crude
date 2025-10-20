// server.js
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(express.json());

// 🔗 Connect to MongoDB
mongoose
  .connect('mongodb://127.0.0.1:27017/productdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ Mongo connection error:', err));

// Routes
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Product CRUD API with MongoDB');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
