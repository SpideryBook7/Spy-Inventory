import { Sequelize } from 'sequelize';
import path from 'path';

// Usar path absoluto para asegurar que la DB se cree en la raíz del proyecto
const dbPath = path.resolve(__dirname, '../../database.sqlite');

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false, // Desactivar logs de SQL para mantener la consola limpia
});

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a SQLite establecida correctamente.');
        // Sincronizar modelos (crear tablas si no existen)
        await sequelize.sync();
        console.log('Modelos sincronizados.');
    } catch (error) {
        console.error('No se pudo conectar a la base de datos:', error);
    }
};
