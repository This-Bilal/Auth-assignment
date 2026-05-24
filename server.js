require('dotenv').config()
const express = require('express')
const userRoute = require('./route/userRoute')
const productRoute = require('./route/productRoute')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.send('Server running')
})

app.use('/users', userRoute)
app.use('/products', productRoute)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})