
import { authHandler } from '../services/auth.services.js';
import asyncErrorHandler from '../utils/asyncErrorHandler.js';
import jwt from 'jsonwebtoken';
import User from '../models/user.modules.js';




export const login = asyncErrorHandler(async (req, res) => {
    const { user, token } = await authHandler.loginService(req.body.role, req.body.identity, req.body.password);



    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
        identity: user.identity,
        role: user.role,
        token: token
    });
})

export const checkAuth = asyncErrorHandler(async (req, res) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({ message: 'Not authenticated' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select('identity role');

        if (!user) {
            return res.status(401).json({ message: 'Not authenticated' });
        }

        return res.status(200).json({
            identity: user.identity,
            role: user.role
        });
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }

        throw error;
    }
});

export const logout = asyncErrorHandler((req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/'
    });

    res.status(200).json({ message: 'User logged out successfully' });
});


