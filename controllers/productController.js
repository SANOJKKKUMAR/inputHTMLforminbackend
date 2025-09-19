const path = require('path');

// Serve HTML File
const getProductForm = (req, res) => {
  console.log("📦 Serving Product Form Page");
  res.sendFile(path.join(__dirname, '../views/products.html'));
};

module.exports = { getProductForm };
