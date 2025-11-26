import { Router } from 'express';
import { Sale } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const sales = await Sale.findAll({ where: { userId }, order: [['date', 'DESC']] });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching sales' });
    }
});

router.post('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const sale = await Sale.create({ ...req.body, userId });
        res.json(sale);
    } catch (error) {
        res.status(500).json({ error: 'Error creating sale' });
    }
});

export default router;
