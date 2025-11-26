import { Router } from 'express';
import { Supplier } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const suppliers = await Supplier.findAll({ where: { userId } });
        res.json(suppliers);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching suppliers' });
    }
});

router.post('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const supplier = await Supplier.create({ ...req.body, userId });
        res.json(supplier);
    } catch (error) {
        res.status(500).json({ error: 'Error creating supplier' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;
        await Supplier.update(req.body, { where: { id, userId } });
        const updated = await Supplier.findOne({ where: { id, userId } });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Error updating supplier' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;
        await Supplier.destroy({ where: { id, userId } });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting supplier' });
    }
});

export default router;
