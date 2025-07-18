const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization')
    if (!authHeader) {
      return res.status(401).json({ message: 'No token, authorization denied' })
    }

    // Check if Bearer token format
    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.slice(7) 
      : authHeader

    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' })
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
    req.user = decoded
    next()

  } catch (error) {
    console.error('Auth middleware error:', error)
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' })
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' })
    }
    
    res.status(500).json({ message: 'Server error in authentication' })
  }
}

module.exports = auth