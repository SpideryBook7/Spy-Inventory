import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';

// --- Product Model ---
export class Product extends Model { }
Product.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    sku: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
    cost: { type: DataTypes.FLOAT, allowNull: false },
    stock: { type: DataTypes.INTEGER, allowNull: false },
    minStock: { type: DataTypes.INTEGER, allowNull: false },
    image: { type: DataTypes.STRING },
}, { sequelize, modelName: 'product' });

// --- Supplier Model ---
export class Supplier extends Model { }
Supplier.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    contact: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING },
}, { sequelize, modelName: 'supplier' });

// --- Movement Model ---
export class Movement extends Model { }
Movement.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    productId: { type: DataTypes.UUID, allowNull: false },
    type: { type: DataTypes.ENUM('in', 'out', 'adjustment'), allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    reason: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { sequelize, modelName: 'movement' });

// --- Sale Model ---
export class Sale extends Model { }
Sale.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    total: { type: DataTypes.FLOAT, allowNull: false },
    date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    paymentMethod: { type: DataTypes.ENUM('cash', 'card', 'transfer'), allowNull: false },
    items: { type: DataTypes.JSON, allowNull: false },
}, { sequelize, modelName: 'sale' });

// --- User Model ---
export class User extends Model { }
User.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'user'), defaultValue: 'admin' },
    password: { type: DataTypes.STRING },
}, { sequelize, modelName: 'user' });

// --- Checklist Model ---
export class Checklist extends Model { }
Checklist.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.ENUM('opening', 'closing', 'cleaning', 'safety'), allowNull: false },
    items: { type: DataTypes.JSON, allowNull: false },
}, { sequelize, modelName: 'checklist' });

// --- Inspection Model ---
export class Inspection extends Model { }
Inspection.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    userId: { type: DataTypes.UUID, allowNull: false },
    checklistId: { type: DataTypes.UUID, allowNull: false },
    date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    items: { type: DataTypes.JSON, allowNull: false },
    status: { type: DataTypes.ENUM('completed', 'pending'), defaultValue: 'completed' },
    notes: { type: DataTypes.STRING },
}, { sequelize, modelName: 'inspection' });
