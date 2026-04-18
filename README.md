# API RESTful de Gestión de Tickets

Esta API permite gestionar tickets de soporte, asignar usuarios, cambiar estados y recibir notificaciones.

## Características

-   **Gestión de Tickets**: Creación, listado, asignación y actualización de estado.
-   **Notificaciones**: Envío automático de correos (simulado) y registro de historial.
-   **Paginación**: Soporte para paginación en el listado de tickets.
-   **Manejo Global de Errores**: Respuestas consistentes ante fallos del sistema.

## Instalación

1.  Clona el repositorio.
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia el servidor:
    ```bash
    npm run dev
    ```
    El servidor correrá en `http://localhost:3000`.

## Endpoints

### Tickets

| Método | Endpoint | Descripción | Parámetros Query |
| :--- | :--- | :--- | :--- |
| `POST` | `/tickets` | Crea un nuevo ticket | |
| `GET` | `/tickets` | Lista todos los tickets (paginado) | `page`, `limit` |
| `PUT` | `/tickets/:id/assign` | Asigna un usuario a un ticket | |
| `PUT` | `/tickets/:id/status` | Cambia el estado de un ticket | |
| `DELETE` | `/tickets/:id` | Elimina un ticket | |
| `GET` | `/tickets/:id/notifications` | Obtiene el historial de notificaciones de un ticket | |

### Notificaciones

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/notifications` | Lista todas las notificaciones registradas |

## Manejo de Errores

La API utiliza un middleware global para capturar errores. Todas las respuestas de error tienen el siguiente formato:

```json
{
    "status": "error",
    "statusCode": 404,
    "message": "Ticket no encontrado",
    "timestamp": "2026-04-18T17:15:00Z"
}
```

## Ejemplos de Uso

### Obtener Tickets Paginados
`GET /tickets?page=1&limit=5`

### Obtener Historial de Notificaciones de un Ticket
`GET /tickets/123-uuid-456/notifications`

---
© 2026 Sistema de Gestión de Tickets
# AWA5
