import jwt from 'jsonwebtoken';
import User from '../models/user.modules.js';

export const getAuthToken = (req) => {
    const bearerMatch = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '');
    return req.cookies?.token || bearerMatch?.[1] || null;
};

export const protectRoute = async (req, res, next) => {
    try {
        const token = getAuthToken(req);

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no token' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }

        const user = await User.findById(decoded.userId).select('-passwordHash');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        req.user = user;

        next();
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
}

export const signupValidator = (req, res, next) => {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
        return res.status(400).json({ message: 'All feilds are required' });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: 'password must more than 6 characters' });
    }


    next();
};
