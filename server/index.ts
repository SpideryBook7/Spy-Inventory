import express from 'express';
import cors from 'cors';
import { connectDB } from './database';
import routes from './routes';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', routes);

// Iniciar servidor
app.listen(PORT, async () => {
    console.log(`Servidor Backend corriendo en http://localhost:${PORT}`);
    await connectDB();
});
