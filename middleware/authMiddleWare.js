const jwt = require('jsonwebtoken')
const secretKey = process.env.SECRET_KEY

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) { 
        return res.status(401).json({msg: 'Invalid token'})
    }

    const token = authHeader.split(" ")[1]

    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(403).json({msg: 'Invalid or expired token'})
        }

        req.user = decoded
        next()
    })
}

const adminOnly = (req, res, next) => {
    if (req.user.role === "user") {
        return res.status(401).json({msg: 'Unathorized! Admin only.'})
    }
    next()
}

module.exports = {verifyToken, adminOnly}