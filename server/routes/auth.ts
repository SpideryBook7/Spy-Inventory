import { Router } from 'express';
import { User } from '../models';

const router = Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'El usuario ya existe' });
        }

        const user = await User.create({ name, email, password });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar usuario' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });

        // In a real app, compare hashed passwords!
        if (!user || user.getDataValue('password') !== password) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error al iniciar sesión' });
    }
});

export default router;
