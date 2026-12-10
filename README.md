# Flore — Plataforma Web de Restaurante y Panel Administrativo

Aplicación web full stack para restaurante con sitio público responsive bilingüe (español e inglés), menú dinámico, carrito de compras para domicilios, reserva de mesas y panel de administración.

---

## Problema que resuelve

Brinda a un restaurante una presencia web moderna conectada a una API REST propia para gestionar pedidos a domicilio, disponibilidad y reserva de mesas, clientes y operación diaria desde un panel administrativo.

## Funcionalidades principales

- **Sitio público:** páginas de Inicio, Menú dinámico por categorías, Domicilios, Reservas, Nosotros e información de ubicación.
- **Experiencia de usuario:** soporte multiidioma ES/EN (`i18next`), animaciones (`framer-motion`), carrusel (`embla-carousel`), formularios validados y carrito lateral persistente.
- **API REST por capas:** autenticación con JWT en cookies y contraseñas cifradas con `bcrypt`, validación de payloads con `zod` y CRUD completo para usuarios, pedidos, mesas y reservas.
- **Panel administrativo:** gestión de órdenes, estadísticas de pedidos, reservas, mesas y usuarios.

## Stack tecnológico

- **Frontend:** React 19, Vite, Tailwind CSS 4, DaisyUI 5, React Router DOM, React Hook Form, Axios, i18next, Framer Motion, SweetAlert2
- **Backend:** Node.js (ESM), Express 4, MongoDB + Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcrypt`, Zod, CORS, Cookie Parser, Morgan, Dotenv
- **Repositorios auxiliares de datos:**
  - [jmolanoo/flore-menu](https://github.com/jmolanoo/flore-menu) *(JSON estático del menú)*
  - [jmolanoo/flore-menu-images](https://github.com/jmolanoo/flore-menu-images) *(imágenes de los platos)*

## Estructura del proyecto

```text
flore_project/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/        # Conexión a MongoDB
│       ├── controllers/   # Lógica de auth, orders, reservations, tables, users
│       ├── libs/          # Generación de JWT
│       ├── middlewares/   # Validación de token y esquemas Zod
│       ├── models/        # Esquemas Mongoose
│       ├── routes/        # Rutas REST /api/*
│       ├── schemas/       # Validadores Zod
│       ├── config.js
│       └── index.js
└── frontend/
    ├── package.json
    ├── public/locales/    # Traducciones ES/EN
    └── src/
        ├── api/           # Clientes Axios por recurso
        ├── components/    # Componentes de tienda (store) y administración (admin)
        ├── context/       # Contextos de Auth, Cart, Orders, Reservations, Tables, Users
        ├── hooks/         # Hooks de menú y animaciones
        └── pages/         # Vistas públicas y dashboard administrativo
```

## Instalación y ejecución local

### 1. Requisitos previos
- Node.js 18+ y npm
- MongoDB ejecutándose en local (o URI de MongoDB Atlas)

### 2. Backend
```bash
cd backend
cp .env.example .env
# Edita .env con tu MONGODB_URI y TOKEN_SECRET si es necesario
npm install
npm run dev
```
El servidor queda disponible en `http://localhost:3000`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
La aplicación queda disponible en `http://localhost:5173`.

## Contribución individual

Proyecto académico colaborativo desarrollado en **equipo de 3 personas**, con participación en el diseño e implementación de frontend y backend y comprensión integral de toda la arquitectura y flujos del sistema.

## Capturas / Demo

*(Pendiente agregar capturas de ejecución en vivo de la tienda y el panel administrativo.)*

## Limitaciones y mejoras futuras

- Añadir pruebas automatizadas de endpoints en backend y de componentes en frontend.
- Agregar variable de entorno `VITE_API_URL` en frontend para facilitar el despliegue en producción.
- Incluir contenedorización con `Dockerfile` / `docker-compose.yml`.
