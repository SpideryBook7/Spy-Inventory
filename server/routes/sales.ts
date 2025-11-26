import { Router } from 'express';
import { Sale } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const sales = await Sale.findAll({ order: [['date', 'DESC']] });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching sales' });
    }
});

router.post('/', async (req, res) => {
    try {
        const sale = await Sale.create(req.body);
        res.json(sale);
    } catch (error) {
        res.status(500).json({ error: 'Error creating sale' });
    }
});

export default router;
