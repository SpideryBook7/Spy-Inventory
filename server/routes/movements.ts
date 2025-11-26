import { Router } from 'express';
import { Movement } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const movements = await Movement.findAll({ order: [['date', 'DESC']] });
        res.json(movements);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching movements' });
    }
});

router.post('/', async (req, res) => {
    try {
        const movement = await Movement.create(req.body);
        res.json(movement);
    } catch (error) {
        res.status(500).json({ error: 'Error creating movement' });
    }
});

export default router;
