<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg">
  <img src="./docs/assets/banner-dark.svg" alt="Floré — Plataforma Web Full Stack de Restaurante" width="100%">
</picture>

<p align="left">
  <img src="https://img.shields.io/badge/React-19-1E3A8A?style=flat-square" alt="React 19"/>
  <img src="https://img.shields.io/badge/Node.js-Express_4-0F766E?style=flat-square" alt="Node.js Express"/>
  <img src="https://img.shields.io/badge/Database-MongoDB_7-0EA5E9?style=flat-square" alt="MongoDB 7"/>
  <img src="https://img.shields.io/badge/Auth_%26_Validation-JWT_%2B_Zod-0F172A?style=flat-square" alt="JWT + Zod"/>
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square" alt="Docker Compose"/>
  <img src="https://img.shields.io/badge/OpenAPI-3.0.3-16A34A?style=flat-square" alt="OpenAPI 3.0.3"/>
</p>

> **Plataforma web full-stack bilingüe (`ES`/`EN`)** para restaurante con catálogo administrable en MongoDB, carrito persistente con miniaturas, cálculo de precios en servidor, reservas inteligentes de 2 pasos, portal de cliente (`/account`), confirmación directa de pedidos por **WhatsApp Web** con plantilla personalizable, analítica y eventos en tiempo real (**SSE**), orquestada con **Docker Compose**.

---

## Demo en Acción

![Floré Brunch — Demo Completo](./docs/assets/demo.gif)

---

## Capacidades Clave

### Tienda Pública (`ES` / `EN`)
- **Catálogo Dinámico y Selector de Cantidad:** búsqueda en tiempo real, filtro por categorías, stepper `- / +` en cada tarjeta y notificaciones tipo toast al agregar platos.
- **Carrito Persistente (`localStorage`):** miniaturas de producto, ajuste de cantidades, subtotales, modal de confirmación validado con **WhatsApp** y dirección, y autocompletado automático para usuarios registrados.
- **Reservas Inteligentes (2 pasos):** consulta mesas libres en tiempo real (`GET /api/tables/available`) según fecha, hora, capacidad (`guestCount`) y zona, con código de confirmación (`RSV-*`).
- **Portal del Cliente (`/account`):** historial de **Mis Pedidos** (con botón *Repetir pedido*), gestión de **Mis Reservas** (cancelación directa) y pestaña **Mis Datos** para actualizar WhatsApp y dirección.

### Panel Administrativo (`/dashboard`)
- **Confirmación Directa en WhatsApp Web:** botón en cada fila de pedido y en el detalle para abrir `web.whatsapp.com/send` directamente en el chat del cliente con el mensaje prearmado.
- **Editor de Plantilla WhatsApp (`/dashboard/whatsapp`):** personalización libre para festividades o eventos insertando variables dinámicas (`{{nombre}}`, `{{pedido}}`, `{{detalle}}`, `{{total}}`, `{{direccion}}`, `{{notas}}`, `{{whatsapp}}`) con **vista previa en vivo**.
- **Analítica Operativa y Tiempo Real (SSE):** KPIs de ventas del día, ticket promedio, reservas de hoy, gráfica de ingresos de los últimos 7 días, Top 5 platos más vendidos y alertas en vivo vía `/api/events`.
- **Gestión Integral:** CRUD de menú (`/dashboard/menu` con toggle Disponible/Agotado), mesas (`/dashboard/tables`), reservas (`/dashboard/reservations`) y usuarios (`/dashboard/users`), con búsqueda, filtros y paginación server-side.

### Seguridad, Calidad y Observabilidad
- **Hardening HTTP y Rate Limiting:** `helmet`, `express-rate-limit`, cabeceras de seguridad en Nginx y validación *fail-fast* de `TOKEN_SECRET` en producción.
- **Integridad Financiera y Dominio:** los precios y totales se recalculan en el servidor consultando `Dish` en MongoDB; protección anti-lockout del último administrador; bloqueo de reservas pasadas o fuera de horario y de eliminación de mesas con reservas activas.
- **Logging y Documentación:** logging estructurado JSON con `pino` + `pino-http` (`x-request-id`) y documentación interactiva **Swagger / OpenAPI 3.0.3** en `/api/docs`.

---

## Arquitectura del Sistema

```mermaid
flowchart LR
  Browser["Navegador Web"] --> Nginx["Nginx (:8080) + Security Headers"]
  Nginx -->|"/api/events (SSE)"| API["Express 4 API (:3000)"]
  Nginx -->|"/api/*"| API
  Nginx -->|"/*"| React["React 19 + Tailwind 4 + i18next"]
  API --> MW["Helmet + RateLimit + Pino + JWT Auth + Zod"]
  MW --> Ctrl["Controllers (HTTP)"]
  Ctrl --> Svc["Services (Lógica + EventBus)"]
  Svc --> Models["Mongoose (User, Dish, Order, Table, Reservation, Setting)"]
  Models --> Mongo[("MongoDB 7")]
```

---

## Estructura del Proyecto

```text
flore_project/
├── docker-compose.yml
├── .env.example
├── docs/assets/
│   ├── banner-dark.svg
│   ├── banner-light.svg
│   └── demo.gif
├── backend/
│   ├── Dockerfile
│   ├── vitest.config.js
│   ├── tests/             # auth, orders, reservations, settings, users (Supertest + Vitest)
│   └── src/
│       ├── app.js
│       ├── index.js
│       ├── config/        # env, database, defaultMenu, seed
│       ├── constants/     # roles, orderStatus, reservationStatus, tableZones, whatsappTemplate
│       ├── controllers/   # Capa HTTP delgada
│       ├── docs/          # Especificación OpenAPI 3.0.3
│       ├── errors/        # AppError
│       ├── middlewares/   # auth, rateLimit, validate, errorHandler
│       ├── models/        # User, Dish, Order, Table, Reservation, Setting
│       ├── routes/        # /api/* + /api/health + /api/events
│       ├── schemas/       # Validadores Zod compartidos
│       ├── services/      # Lógica de negocio
│       └── utils/         # asyncHandler, jwt, cookie, time, pagination, eventBus, logger
└── frontend/
    ├── Dockerfile         # Multi-stage (lint + vitest + vite build -> nginx)
    ├── nginx.conf
    ├── public/locales/    # Traducciones ES / EN (i18next)
    └── src/
        ├── __tests__/     # Vitest + Testing Library
        ├── api/           # Cliente Axios + *.api.js
        ├── assets/        # Imágenes WebP optimizadas y estilos
        ├── components/    # common/, store/, admin/
        ├── config/        # env, i18n
        ├── constants/     # adminNav, orderStatus, reservationStatus, tableZones
        ├── context/       # Auth, Cart, CartUI + contextos scoped de Admin
        ├── hooks/         # store/ y admin/ (SSE)
        ├── layouts/       # PublicLayout, AdminLayout
        ├── pages/         # store/ (incl. AccountPage) y admin/
        ├── routes/        # ProtectedRoute
        └── utils/         # format, validators, whatsapp
```

---

## Quickstart con Docker (Recomendado)

```bash
docker compose up --build -d
```

- **Aplicación Web:** `http://localhost:8080`
- **API Swagger / OpenAPI:** `http://localhost:8080/api/docs`
- **API Healthcheck:** `http://localhost:8080/api/health`

### Datos de Ejemplo (Seed Automático)
Al iniciar con `SEED_DEFAULT_DATA=true` (habilitado por defecto en [docker-compose.yml](./docker-compose.yml)), el backend puebla automáticamente si las colecciones están vacías:
- **Administrador:** `admin@flore.com` / `admin123`
- **5 clientes de ejemplo** (ej. `camila@ejemplo.com` / `cliente123`), **6 mesas**, **21 platos** del menú Floré, **10 pedidos** distribuidos en los últimos días y **7 reservas**.

---

## Pruebas

### Backend (`Vitest` + `Supertest`)
```bash
cd backend
npm test
```

### Frontend (`ESLint` + `Vitest` + `Testing Library` + `Vite Build`)
```bash
cd frontend
npm run lint && npm test && npm run build
```
