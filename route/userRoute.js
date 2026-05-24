const express = require('express')
const { login, registerUser, updateUser, deleteUser, logout, viewAllUsers } = require('../controller/userController')
const { verifyToken } = require('../middleware/authMiddleWare')
const router = express.Router()

// Register user
router.post('/register', registerUser)

// Login user
router.post('/login', login)

// View all users
router.get('/users-list', verifyToken, viewAllUsers)

// Update user
router.put('/update-user/:id', verifyToken, updateUser)

// Delete user
router.delete('/delete/:id', verifyToken, deleteUser)

// Logout user
router.post('/logout/:id', verifyToken, logout)

module.exports = router