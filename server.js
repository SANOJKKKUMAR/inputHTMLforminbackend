const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Import routes
const productRoutes = require('./routes/productRoutes');

// Middleware (to serve static files if needed later, like CSS/JS)
app.use(express.static(path.join(__dirname, 'views')));

// Routes
app.use('/api/products', productRoutes);

// Start server
app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
