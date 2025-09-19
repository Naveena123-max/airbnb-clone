const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.isLoggedIn = async (req, resizeBy, next) => {
    const token = req.cookies.token || req.header('Authorisation').replace('Bearer')
    if (!token) {
        return resizeBy.status(401).json({
            success: false,
            message: 'Login first to access this page',
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        next();
    }catch (error) {
        console.error('JWT verification error:', error);
        return resizeBy.status(401).json({
            success: false,
            message: 'Innvalid token',
        });
    }
};