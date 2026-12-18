<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/hero-brand-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/hero-brand-light.png">
    <img src="./docs/assets/hero-brand-light.png" alt="Floré Brunch — Plataforma Web de Restaurante y Reservas" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19_%2B_Vite-4a3046?style=for-the-badge&logo=react&logoColor=f7eef5" alt="React 19 + Vite"/>
  <img src="https://img.shields.io/badge/Node.js-Express-6e4b68?style=for-the-badge&logo=nodedotjs&logoColor=ffffff" alt="Node.js Express"/>
  <img src="https://img.shields.io/badge/MongoDB-7-9C7696?style=for-the-badge&logo=mongodb&logoColor=ffffff" alt="MongoDB 7"/>
  <img src="https://img.shields.io/badge/Docker-Compose-4a3046?style=for-the-badge&logo=docker&logoColor=f7eef5" alt="Docker Compose"/>
  <img src="https://img.shields.io/badge/WhatsApp-Web_Directo-6e4b68?style=for-the-badge&logo=whatsapp&logoColor=ffffff" alt="WhatsApp Web Directo"/>
  <img src="https://img.shields.io/badge/Bilingüe-ES_%2F_EN-9C7696?style=for-the-badge" alt="Bilingüe ES / EN"/>
  <a href="https://github.com/jmolanoo/flore_project/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/jmolanoo/flore_project/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI" alt="CI Status"/></a>
  <a href="https://github.com/jmolanoo/flore_project/actions/workflows/ci.yml"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/jmolanoo/flore_project/badges/coverage.json&style=for-the-badge" alt="Cobertura"/></a>
</p>

<p align="center">
  <strong>Floré Brunch</strong> es una plataforma web bilingüe (<code>ES</code> / <code>EN</code>) diseñada para llevar la experiencia del restaurante de principio a fin: menú interactivo con selector de cantidades, carrito persistente con miniaturas, <strong>reservas inteligentes en 2 pasos</strong>, portal personal del cliente, <strong>confirmación directa de pedidos por WhatsApp Web</strong> con plantilla personalizable y un <strong>panel administrativo en tiempo real</strong> listo para operar.
</p>

---

## Demo en Acción

<p align="center">
  <img src="./docs/assets/demo.gif" alt="Recorrido completo de Floré Brunch en vivo" width="100%">
</p>

<p align="center">
  <sub>Inicio bilingüe · Catálogo y selector de cantidades · Carrito con miniaturas y pedido · Reservas en 2 pasos · Panel administrativo, analítica y editor de plantilla WhatsApp</sub>
</p>

---

## Funcionalidades Insignia

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>💬 Confirmación Directa por WhatsApp Web</h3>
      <ul>
        <li><strong>Un clic hacia el chat:</strong> cada pedido en administración abre directamente <code>web.whatsapp.com</code> con el número del cliente y el mensaje listo para enviar.</li>
        <li><strong>Editor de plantilla personalizable:</strong> adapta el saludo y tono según festividades, promociones o eventos desde <code>/dashboard/whatsapp</code>.</li>
        <li><strong>Etiquetas dinámicas y vista previa:</strong> inserta nombre, código, platos, total, dirección, notas y WhatsApp con simulación en vivo tipo chat.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🥐 Menú Interactivo &amp; Carrito Persistente</h3>
      <ul>
        <li><strong>Catálogo visual por categorías:</strong> búsqueda instantánea de platos o ingredientes, filtros por sección y etiquetas de destacados.</li>
        <li><strong>Selector de cantidad en tarjeta:</strong> controla exactamente cuántas unidades agregar desde el botón <code>- / +</code> sin salir del menú.</li>
        <li><strong>Carrito lateral con miniaturas:</strong> ajuste rápido de ítems, subtotales claros y formulario validado con autocompletado para usuarios con sesión.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📅 Reservas Inteligentes &amp; Portal de Cliente</h3>
      <ul>
        <li><strong>Disponibilidad en tiempo real:</strong> consulta mesas libres según fecha, franja horaria, número de personas y zona (Principal, Terraza o VIP).</li>
        <li><strong>Confirmación inmediata:</strong> código único de reserva (<code>RSV-*</code>) con validación de horarios de atención.</li>
        <li><strong>Portal personal (<code>/account</code>):</strong> historial de pedidos con botón <em>Repetir pedido</em>, gestión de reservas y edición de WhatsApp y dirección.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>📊 Panel Administrativo en Tiempo Real</h3>
      <ul>
        <li><strong>Métricas operativas en vivo:</strong> ventas del día, ticket promedio, estado de órdenes, reservas del día y gráfica de ingresos de los últimos 7 días.</li>
        <li><strong>Top 5 platos más vendidos:</strong> seguimiento automático de demanda y estados de pedido en vivo mediante actualizaciones en tiempo real.</li>
        <li><strong>Gestión integral:</strong> administración completa de órdenes, menú (Disponible / Agotado), mesas, reservas y usuarios desde una sola interfaz.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Galería Visual de la Aplicación

<p align="center">
  <img src="./docs/assets/screen-home.png" alt="Página de inicio de Floré Brunch" width="100%">
  <br>
  <sub><strong>Página de Inicio</strong> — Navegación bilingüe (<code>ES</code> / <code>EN</code>), acceso rápido al carrito, cuenta de usuario y carrusel principal.</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/screen-menu-cart.png" alt="Menú interactivo y carrito con miniaturas" width="100%">
      <br>
      <sub><strong>Menú y Carrito</strong> — Búsqueda, selector de cantidad por plato y carrito lateral con miniaturas y subtotales.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/screen-reservation.png" alt="Modal inteligente de reserva en dos pasos" width="100%">
      <br>
      <sub><strong>Reservas en 2 Pasos</strong> — Consulta de mesas libres en vivo por fecha, hora, capacidad y zona del restaurante.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/screen-admin.png" alt="Panel administrativo y analítica de Floré Brunch" width="100%">
      <br>
      <sub><strong>Panel Administrativo</strong> — KPIs diarios, gráfica de ingresos de 7 días y ranking Top 5 de platos más vendidos.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/screen-whatsapp.png" alt="Editor de plantilla personalizada de WhatsApp" width="100%">
      <br>
      <sub><strong>Plantilla de WhatsApp</strong> — Inserción de variables en un clic y vista previa instantánea del mensaje para el cliente.</sub>
    </td>
  </tr>
</table>

---

## Tecnologías Principales

| Capa | Stack |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS 4, React Router, i18next (`ES` / `EN`) |
| **Backend** | Node.js, Express 4, autenticación JWT en cookies HttpOnly, validación Zod |
| **Base de Datos** | MongoDB 7 con carga automática de menú, mesas, clientes y pedidos de ejemplo |
| **Integraciones** | WhatsApp Web directo (`web.whatsapp.com`), alertas en tiempo real (SSE), OpenAPI / Swagger |
| **Despliegue** | Docker Compose (`frontend` Nginx, `backend` API, `mongodb` 7) |

---

## Pruebas y Cobertura

La plataforma cuenta con **16 pruebas automatizadas** (**9 de integración en backend** y **7 de interfaz en frontend**) ejecutadas automáticamente en cada `push` con **GitHub Actions** (levantando un contenedor `mongo:7` real para backend), junto con `ESLint`, build de producción y reportes de cobertura **Vitest V8**:

| Capa | Cantidad | Herramientas y alcance |
| :--- | :--- | :--- |
| **Backend (Integración API)** | **9 pruebas** (`5` archivos) | `Vitest` + `Supertest` + `@vitest/coverage-v8` + `MongoDB 7` (registro/RBAC, órdenes y precios server-side, reservas por aforo, ajustes WhatsApp y usuarios) |
| **Frontend (UI & Flujos)** | **7 pruebas** (`4` archivos) | `Vitest` + `Testing Library` + `@vitest/coverage-v8` + `ESLint` + `vite build` |

```bash
# Backend: ejecutar las 9 pruebas de integración con cobertura (requiere MongoDB en MONGODB_URI)
cd backend
npm run test:coverage

# Frontend: lint, 7 pruebas con cobertura y build de producción
cd frontend
npm run lint && npm run test:coverage && npm run build
```

---

## Arranque Rápido con Docker

Levanta toda la plataforma (tienda pública, panel administrativo, API y base de datos precargada) en 3 comandos:

```bash
git clone https://github.com/jmolanoo/flore_project.git
cd flore_project
cp .env.example .env
docker compose up --build -d
```

Una vez iniciados los contenedores, abre en tu navegador:

- **Tienda Pública y Panel Admin:** http://localhost:8080
- **Documentación Interactiva API (Swagger):** http://localhost:8080/api/docs

### Cuentas de Prueba Precargadas

Al iniciar por primera vez, el sistema crea automáticamente menú completo (21 platos), 6 mesas, pedidos, reservas y las siguientes cuentas:

| Rol | Correo | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin@flore.com` | `admin123` |
| **Cliente** | `camila@ejemplo.com` | `cliente123` |

<details>
<summary><strong>Configuración opcional (.env), ejecución local y pruebas</strong></summary>

<br>

#### 1. Variables opcionales en `.env`
El archivo `.env.example` incluye los valores listos para desarrollo local (`.env` está excluido de Git):
- **Puertos y orígenes:** `FRONTEND_PORT`, `BACKEND_PORT`, `FRONTEND_URL`.
- **Seguridad:** `TOKEN_SECRET`, `COOKIE_SECURE`.
- **Datos de ejemplo:** `SEED_DEFAULT_DATA`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`.

#### 2. Ejecución local sin Docker
1. **MongoDB 7:** asegúrate de tener una instancia disponible para el backend (`MONGODB_URI` en `backend/.env`).
2. **Backend Express:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. **Frontend React + Vite:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

#### 3. Pruebas automatizadas
- **Backend (`Vitest` + `Supertest`):** `cd backend && npm test`
- **Frontend (`ESLint` + `Vitest` + `Build`):** `cd frontend && npm run lint && npm test && npm run build`

</details>
