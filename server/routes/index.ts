import { Router } from 'express';
import authRoutes from './auth';
import productRoutes from './products';
import saleRoutes from './sales';
import movementRoutes from './movements';
import supplierRoutes from './suppliers';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/sales', saleRoutes);
router.use('/movements', movementRoutes);
router.use('/suppliers', supplierRoutes);

router.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend funcionando correctamente' });
});

export default router;
