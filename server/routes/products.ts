import { Router } from 'express';
import { Product } from '../models';

const router = Router();

// Get all products
router.get('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const products = await Product.findAll({ where: { userId } });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching products' });
    }
});

// Create product
router.post('/', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const product = await Product.create({ ...req.body, userId });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error creating product' });
    }
});

// Update product
router.put('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;
        await Product.update(req.body, { where: { id, userId } });
        const updatedProduct = await Product.findOne({ where: { id, userId } });
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error updating product' });
    }
});

// Delete product
router.delete('/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { id } = req.params;
        await Product.destroy({ where: { id, userId } });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting product' });
    }
});

export default router;
