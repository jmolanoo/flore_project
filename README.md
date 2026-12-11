<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg">
  <img src="./docs/assets/banner-dark.svg" alt="Flore — Plataforma Web Full Stack de Restaurante" width="100%">
</picture>

<p align="left">
  <img src="https://img.shields.io/badge/React-19-1E3A8A?style=flat-square" alt="React 19"/>
  <img src="https://img.shields.io/badge/Node.js-Express_4-0F766E?style=flat-square" alt="Node.js Express"/>
  <img src="https://img.shields.io/badge/Database-MongoDB-0EA5E9?style=flat-square" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Auth_%26_Validation-JWT_%2B_Zod-0F172A?style=flat-square" alt="JWT + Zod"/>
</p>

> **Plataforma web full-stack bilingüe (ES/EN)** para restaurante con menú dinámico, carrito persistente para domicilios, sistema de reserva de mesas y panel administrativo respaldado por API REST validada con **Zod** y autenticada con **JWT en cookies**.

---

## Alcance Funcional y Métricas Verificadas

- **Autoría:** Proyecto colaborativo en equipo de 3 personas con dominio integral de frontend y backend.
- **Superficie Frontend (`React 19 + Vite + Tailwind CSS 4 + DaisyUI 5`):** `5` vistas públicas (`Home`, `Menu`, `Delivery`, `Reservation`, `Us`), `7` Context Providers (`Auth`, `Cart`, `CartUI`, `Order`, `Reservation`, `Table`, `User`), `6` módulos cliente Axios y dashboard administrativo con `14` componentes especializados (`OrderStats`, `OrderTable`, modales CRUD).
- **Superficie Backend (`Node.js ESM + Express 4 + Mongoose`):** `5` archivos de rutas (`/api/*`), `5` controladores, `4` modelos Mongoose (`User`, `Order`, `Table`, `Reservation`), `4` esquemas de validación estricta `Zod` y `2` middlewares (`validateToken`, `validate.middleware`).
- **Repositorios de datos desacoplados:** [jmolanoo/flore-menu](https://github.com/jmolanoo/flore-menu) y [jmolanoo/flore-menu-images](https://github.com/jmolanoo/flore-menu-images).

---

## Arquitectura del Sistema

```mermaid
flowchart LR
  UI["React 19 + Tailwind 4 + i18next (ES/EN)"] --> Ctx["7 Context Providers + Axios"]
  UI --> MenuRepo["Repos Estáticos (flore-menu / images)"]
  Ctx --> Routes["Express 4 Routes (5 Módulos)"]
  Routes --> MW["Middlewares (validateToken JWT + Zod Schema)"]
  MW --> Ctrl["5 Controladores"]
  Ctrl --> Models["4 Modelos Mongoose"]
  Models --> Mongo[("MongoDB")]
```

### Flujo de Operación Protegida (JWT Cookie + Validación Zod)

```mermaid
sequenceDiagram
  autonumber
  actor U as Usuario / Admin
  participant FE as React + Axios
  participant VT as validateToken (JWT)
  participant ZV as validate.middleware (Zod)
  participant C as Controller
  participant DB as MongoDB

  U->>FE: Envía pedido o reserva (React Hook Form)
  FE->>VT: Request API con cookie HTTP JWT
  VT-->>FE: 401 si token ausente o inválido
  VT->>ZV: Payload JSON pasa a validación de esquema
  ZV-->>FE: 400 con errores tipados si esquema falla
  ZV->>C: Request validado + userId verificado
  C->>DB: Persiste documento Mongoose
  DB-->>FE: 201 / 200 JSON actualizado
```

---

## Decisiones de Ingeniería y Trade-offs

| Decisión Técnica | Alternativa Descartada | Justificación | Trade-off Asumido |
| :--- | :--- | :--- | :--- |
| **Validación declarativa con `Zod` en middleware** | Validaciones manuales dentro de cada controlador | Separa reglas de contrato HTTP de la lógica de negocio y unifica respuestas de error | Requiere mantener sincronizados los esquemas frontend/backend |
| **JWT en cookies HTTP + `bcrypt`** | Tokens en `localStorage` | Mitiga exposición de tokens frente a XSS básico en el cliente | Exige configuración explícita de `CORS` (`credentials: true`) entre puertos dev |
| **Catálogo desacoplado en repos estáticos (`flore-menu`)** | CRUD completo de platos en MongoDB | Permite actualizar menú e imágenes sin migrar base de datos ni redeploy del backend | Gestión de cambios del menú requiere commits en el repo auxiliar |

---

## Estructura del Proyecto

```text
flore_project/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/        # Conexión MongoDB
│       ├── controllers/   # auth, orders, reservations, tables, users
│       ├── libs/          # Generación de JWT
│       ├── middlewares/   # validateToken.js, validate.middleware.js
│       ├── models/        # User, Order, Table, Reservation
│       ├── routes/        # 5 módulos /api/*
│       └── schemas/       # 4 validadores Zod
└── frontend/
    ├── public/locales/    # Traducciones ES / EN (i18next)
    └── src/
        ├── api/           # 6 clientes Axios
        ├── components/    # Componentes store y 14 componentes admin
        ├── context/       # 7 Context Providers
        └── pages/         # 5 vistas públicas + Dashboard admin
```

---

## Quickstart Local

### 1. Requisitos previos
- Node.js 18+ y npm
- MongoDB local o MongoDB Atlas

### 2. Backend
```bash
cd backend
cp .env.example .env
# Configurar MONGODB_URI, TOKEN_SECRET, FRONTEND_URL y PORT
npm install
npm run dev
```
Servidor API en `http://localhost:3000`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Aplicación web en `http://localhost:5173`.

---

## Limitaciones Conocidas y Roadmap

- Incorporar pruebas automatizadas de endpoints (`Supertest` + `Vitest`/`Jest`) y de flujos clave en frontend.
- Parametrizar `VITE_API_URL` mediante `.env` en frontend para despliegues multi-entorno.
- Añadir `Dockerfile` y `docker-compose.yml` para orquestar backend, frontend y MongoDB en un solo comando.
