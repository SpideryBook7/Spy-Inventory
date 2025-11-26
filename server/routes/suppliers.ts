import { Router } from 'express';
import { Supplier } from '../models';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const suppliers = await Supplier.findAll();
        res.json(suppliers);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching suppliers' });
    }
});

router.post('/', async (req, res) => {
    try {
        const supplier = await Supplier.create(req.body);
        res.json(supplier);
    } catch (error) {
        res.status(500).json({ error: 'Error creating supplier' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Supplier.update(req.body, { where: { id } });
        const updated = await Supplier.findByPk(id);
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Error updating supplier' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Supplier.destroy({ where: { id } });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting supplier' });
    }
});

export default router;
