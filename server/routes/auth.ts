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

// Update User
router.put('/update', async (req, res) => {
    try {
        const { id, name, password, newPassword } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        // Si se intenta cambiar la contraseña, verificar la actual
        if (password && newPassword) {
            if (user.getDataValue('password') !== password) {
                return res.status(401).json({ error: 'Contraseña actual incorrecta' });
            }
            user.setDataValue('password', newPassword);
        }

        if (name) {
            user.setDataValue('name', name);
        }

        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar perfil' });
    }
});

export default router;
