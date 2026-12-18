export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Floré Brunch API",
    version: "1.0.0",
    description:
      "REST API para Floré Brunch: catálogo de menú, pedidos con validación de precios en servidor, reservas con disponibilidad en tiempo real, gestión de mesas, usuarios y eventos SSE.",
  },
  servers: [{ url: "/api", description: "API Base" }],
  tags: [
    { name: "Health" },
    { name: "Auth" },
    { name: "Dishes" },
    { name: "Orders" },
    { name: "Tables" },
    { name: "Reservations" },
    { name: "Users" },
    { name: "Events" },
    { name: "Settings" },
  ],
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "token",
      },
    },
  },
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Estado de la API y conexión a MongoDB",
        responses: {
          200: { description: "Servicio saludable" },
          503: { description: "Base de datos desconectada" },
        },
      },
    },
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Registrar nueva cuenta de cliente",
        responses: {
          201: { description: "Cliente creado y cookie JWT asignada" },
          400: { description: "Datos inválidos o correo existente" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Iniciar sesión",
        responses: {
          200: { description: "Autenticación exitosa con cookie HttpOnly" },
          400: { description: "Credenciales inválidas" },
        },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Cerrar sesión y limpiar cookie JWT",
        responses: { 200: { description: "Sesión cerrada" } },
      },
    },
    "/auth/verify": {
      get: {
        tags: ["Auth"],
        summary: "Verificar sesión actual",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "Usuario autenticado" },
          401: { description: "No autenticado" },
        },
      },
    },
    "/auth/profile": {
      get: {
        tags: ["Auth"],
        summary: "Obtener datos del perfil autenticado",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "Perfil de usuario" },
          401: { description: "No autenticado" },
        },
      },
      put: {
        tags: ["Auth"],
        summary: "Actualizar nombre, WhatsApp y dirección del perfil autenticado",
        security: [{ cookieAuth: [] }],
        responses: {
          200: { description: "Perfil actualizado" },
          400: { description: "Datos inválidos" },
        },
      },
    },
    "/dishes": {
      get: {
        tags: ["Dishes"],
        summary: "Listar platos del menú",
        parameters: [
          { name: "category", in: "query", schema: { type: "string" } },
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "includeUnavailable", in: "query", schema: { type: "boolean" } },
        ],
        responses: { 200: { description: "Listado de platos" } },
      },
      post: {
        tags: ["Dishes"],
        summary: "Crear plato (solo empleados)",
        security: [{ cookieAuth: [] }],
        responses: { 201: { description: "Plato creado" } },
      },
    },
    "/dishes/{id}": {
      put: {
        tags: ["Dishes"],
        summary: "Actualizar plato (solo empleados)",
        security: [{ cookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Plato actualizado" } },
      },
      delete: {
        tags: ["Dishes"],
        summary: "Eliminar plato (solo empleados)",
        security: [{ cookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Plato eliminado" } },
      },
    },
    "/dishes/{id}/availability": {
      patch: {
        tags: ["Dishes"],
        summary: "Activar o desactivar disponibilidad del plato",
        security: [{ cookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Disponibilidad actualizada" } },
      },
    },
    "/orders": {
      post: {
        tags: ["Orders"],
        summary: "Crear orden (precios validados desde MongoDB)",
        responses: { 201: { description: "Orden creada" } },
      },
      get: {
        tags: ["Orders"],
        summary: "Listar órdenes (soporta paginación y filtros)",
        security: [{ cookieAuth: [] }],
        parameters: [
          { name: "status", in: "query", schema: { type: "string" } },
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "page", in: "query", schema: { type: "integer" } },
          { name: "limit", in: "query", schema: { type: "integer" } },
        ],
        responses: { 200: { description: "Órdenes encontradas" } },
      },
    },
    "/orders/mine": {
      get: {
        tags: ["Orders"],
        summary: "Obtener pedidos del cliente autenticado",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Pedidos del usuario" } },
      },
    },
    "/orders/stats": {
      get: {
        tags: ["Orders"],
        summary: "KPIs de ventas, tendencia de 7 días y top platos",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Estadísticas operativas" } },
      },
    },
    "/orders/{id}/status": {
      patch: {
        tags: ["Orders"],
        summary: "Actualizar estado de una orden",
        security: [{ cookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Estado actualizado" } },
      },
    },
    "/tables": {
      get: {
        tags: ["Tables"],
        summary: "Listar mesas del restaurante",
        responses: { 200: { description: "Listado de mesas" } },
      },
      post: {
        tags: ["Tables"],
        summary: "Crear mesa (solo empleados)",
        security: [{ cookieAuth: [] }],
        responses: { 201: { description: "Mesa creada" } },
      },
    },
    "/tables/available": {
      get: {
        tags: ["Tables"],
        summary: "Consultar mesas disponibles por fecha, hora, capacidad y zona",
        parameters: [
          { name: "fecha", in: "query", required: true, schema: { type: "string" } },
          { name: "horaInicio", in: "query", required: true, schema: { type: "string" } },
          { name: "guestCount", in: "query", schema: { type: "integer" } },
          { name: "zona", in: "query", schema: { type: "string" } },
        ],
        responses: { 200: { description: "Mesas disponibles" } },
      },
    },
    "/reservations": {
      post: {
        tags: ["Reservations"],
        summary: "Crear reserva de mesa",
        responses: { 201: { description: "Reserva confirmada" } },
      },
      get: {
        tags: ["Reservations"],
        summary: "Listar reservas (solo empleados)",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Listado de reservas" } },
      },
    },
    "/reservations/mine": {
      get: {
        tags: ["Reservations"],
        summary: "Listar reservas del cliente autenticado",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Reservas del usuario" } },
      },
    },
    "/reservations/{id}/cancel": {
      patch: {
        tags: ["Reservations"],
        summary: "Cancelar una reserva propia",
        security: [{ cookieAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "Reserva cancelada" } },
      },
    },
    "/users": {
      get: {
        tags: ["Users"],
        summary: "Listar usuarios (solo empleados)",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Listado de usuarios" } },
      },
    },
    "/events": {
      get: {
        tags: ["Events"],
        summary: "Stream SSE de eventos en tiempo real para cocina y recepción",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Stream text/event-stream" } },
      },
    },
    "/settings/whatsapp-template": {
      get: {
        tags: ["Settings"],
        summary: "Obtener plantilla editable de mensaje WhatsApp",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Plantilla y variables disponibles" } },
      },
      put: {
        tags: ["Settings"],
        summary: "Actualizar plantilla de mensaje WhatsApp",
        security: [{ cookieAuth: [] }],
        responses: { 200: { description: "Plantilla actualizada" } },
      },
    },
  },
};
