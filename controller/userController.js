const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')
const secretKey = process.env.SECRET_KEY
const userData = require('../data/usersData.json')

const fileName = path.join(__dirname, '../data/usersData.json')

// const readFile = () => {
//     fs.readFileSync(fileName, 'utf8')
// }

const writeFile = (userData) => {
    const data = fs.writeFileSync(fileName, JSON.stringify(userData, null, 2))
    return data
}

const registerUser = (req, res) => {
    const {name, email, password, role} = req.body

    if (!name || !email || !password || !role) {
        return res.status(400).json({msg: 'Name, emaill, password and role are required'})
    }

    const newUser = {
        id: Math.floor(Math.random() * 1000000),
        name,
        email, 
        password,
        role
    }

    userData.push(newUser)

    writeFile(userData)
    
    return res.status(201).json({
        msg: 'User created successfully!',
        data: newUser
    })
}

const login = (req, res) => {
    const users = userData
    const {email, password} = req.body

    if (!email || !password) {
        return res.status(400).json({
            msg: 'Eamil and password are required'
        })
    }

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) return res.status(404).json({
        msg: 'Invalid email or password'
    })

    const token = jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    },
        secretKey,
    {
        expiresIn: "1d",
    })

    return res.status(200).json({
        msg: 'Login successful',
        user,
        token
    })
}

const updateUser = (req, res) => {
    const users = userData
    const {name, email, password, role} = req.body
    const userId = parseInt(req.params.id)

    const updateUser = users.findIndex((u) => u.id === userId)

    users[updateUser] = {...users[updateUser], name: name, email: email, password: password, role: role}

    if (!name || !email || !password || !role) {
        return res.status(400).json({msg: 'No field is to be left empty'})
    }

    writeFile(users)
    return res.status(200).json({
        msg: 'User updated successfully',
        data: req.body
    })
}

const deleteUser = (req, res) => {
    const users = userData
    const userId = parseInt(req.params.id)

    if (!userId) return res.status('404').json({
        msg: 'User Id needed for this operation'
    })

    const removeUser = users.filter(u => u.id !== userId)

    writeFile(removeUser)

    return res.status(200).json({
        msg: `User deleted successfully`
    })
}

const logout = (req, res) => {
    const users = userData
    const userId = parseInt(req.params.id)

    let user = users.find((u) => u.id === userId)

    user = null

    return res.status(200).json({msg: 'User logged out successfully'})
}

const viewAllUsers = (req, res) => {
    const users = userData
    return res.status(200).json({
        msg: 'All users',
        users    
    })
}

module.exports = {registerUser, login, updateUser, deleteUser, logout, viewAllUsers}