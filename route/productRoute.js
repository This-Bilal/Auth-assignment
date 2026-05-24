const express = require('express')
const { verifyToken, adminOnly } = require('../middleware/authMiddleWare')
const { createProduct, editProduct, deleteProduct, viewAllProducts, viewById } = require('../controller/productController')
const router = express.Router()

// Create product
router.post('/create-product', verifyToken, adminOnly, createProduct)

// Edit product
router.put('/edit-product/:id', verifyToken, adminOnly, editProduct)

// Delete product
router.delete('/delete-product/:id', verifyToken, adminOnly, deleteProduct)

// View all products
router.get('/products-list', verifyToken, viewAllProducts)

// View product by id
router.get('/product/:id', verifyToken, viewById)

module.exports = router