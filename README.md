# 🕵️‍♂️ SpyInvent - Sistema de Gestión de Inventario

**SpyInvent** es una aplicación web moderna y robusta diseñada para la gestión eficiente de inventarios, ventas y proveedores en pequeñas y medianas empresas. Construida con una arquitectura Full Stack, combina una interfaz de usuario premium con un backend sólido y persistencia de datos.

![SpyInvent Dashboard](https://via.placeholder.com/800x400?text=SpyInvent+Dashboard+Preview)

## 🚀 Características Principales

*   **📊 Dashboard Interactivo**: Visualización de KPIs en tiempo real (Ventas, Stock, Valor del Inventario).
*   **📦 Gestión de Inventario**: CRUD completo de productos con control de stock mínimo y alertas.
*   **🛒 Punto de Venta (POS)**: Interfaz ágil para registrar ventas y descontar stock automáticamente.
*   **🔐 Autenticación Segura**: Sistema de Login y Registro con sesiones persistentes y aislamiento de datos por usuario.
*   **🔄 Movimientos de Stock**: Registro detallado de entradas, salidas y ajustes.
*   **👥 Gestión de Proveedores**: Base de datos de contactos y proveedores.
*   **📋 Checklists e Inspecciones**: Herramientas para el control operativo diario.
*   **⚙️ Configuración**: Personalización de perfil y preferencias.

## 🛠️ Tecnologías Utilizadas

### Frontend
*   **React 18**: Biblioteca UI para componentes interactivos.
*   **TypeScript**: Tipado estático para mayor robustez.
*   **Vite**: Build tool de última generación para desarrollo rápido.
*   **Tailwind CSS**: Framework de utilidades para un diseño moderno y responsivo.
*   **Zustand**: Gestión de estado global ligero y potente.
*   **React Router DOM**: Enrutamiento declarativo.
*   **Lucide React**: Iconografía moderna y consistente.

### Backend
*   **Node.js & Express**: Servidor RESTful API.
*   **SQLite**: Base de datos relacional ligera y portátil.
*   **Sequelize**: ORM para manejo de modelos y consultas SQL.

## 📦 Instalación y Uso

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Clonar el repositorio**:
    ```bash
    git clone https://github.com/SpideryBook7/SpyInventory.git
    cd SpyInventory
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo**:
    Este comando iniciará tanto el frontend (Vite) como el backend (Express) concurrentemente.
    ```bash
    npm run dev
    ```

4.  **Acceder a la aplicación**:
    Abre tu navegador en `http://localhost:5173`.

## 🗄️ Estructura del Proyecto

```
spy-invent/
├── server/                 # Backend (Node.js + Express)
│   ├── models/             # Modelos Sequelize (SQLite)
│   ├── routes/             # Endpoints de la API
│   └── database.ts         # Configuración de la BD
├── src/                    # Frontend (React)
│   ├── components/         # Componentes reutilizables
│   ├── pages/              # Vistas principales
│   ├── store/              # Estado global (Zustand)
│   └── types/              # Definiciones TypeScript
└── database.sqlite         # Archivo de base de datos local
```

## 🛡️ Seguridad y Aislamiento

El sistema implementa un modelo de aislamiento lógico donde cada usuario registrado tiene acceso exclusivo a sus propios datos. La autenticación se maneja mediante tokens y validaciones en el backend para asegurar la integridad de la información.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

---

Desarrollado con ❤️ por [SpideryBook7]
