import express from 'express'
import { checkAuth, login, logout } from '../controller/auth.controllers.js';
import { authorize } from "../middleware/authorization.middleware.js";


const router = express.Router();



router.post('/login', login);
router.get('/check-auth', checkAuth);
router.post('/logout', logout);
router.get("/admin", authorize("admin"), (req, res) => {
    res.status(200).json({ message: "Welcome, admin!" });
});
router.get("/student", authorize("student"), (req, res) => {
    res.status(200).json({ message: "Welcome, student!" });
});
router.get("/educator", authorize("educator"), (req, res) => {
    res.status(200).json({ message: "Welcome, educator!" });
});




export default router;