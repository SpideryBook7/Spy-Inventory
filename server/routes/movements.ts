import { Router } from 'express';
import { Movement } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const movements = await Movement.findAll({ where: { userId }, order: [['date', 'DESC']] });
        res.json(movements);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching movements' });
    }
});

router.post('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const movement = await Movement.create({ ...req.body, userId });
        res.json(movement);
    } catch (error) {
        res.status(500).json({ error: 'Error creating movement' });
    }
});

export default router;
