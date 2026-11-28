import jwt from 'jsonwebtoken';
import { getAuthToken } from './auth.middleware.js';

export const authorize = (...allowedRoles) => (req, res, next) => {
    const token = getAuthToken(req);

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!allowedRoles.includes(decoded.role)) {
            return res.status(403).json({
                message: 'You are not authorized to access this feature'
            });
        }

        req.authUser = decoded;
        return next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Token expired',
                code: 'TOKEN_EXPIRED'
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                message: 'Invalid token',
                code: 'INVALID_TOKEN'
            });
        }

        return next(error);
    }
};
