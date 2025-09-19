const express = require('express');
const router = express.Router();
const { getProductForm } = require('../controllers/productController');

// GET endpoint → Serve HTML Form
router.get('/', getProductForm);

module.exports = router;
