# Frontend de Tareas - Angular SPA

Una aplicación web moderna y bonita para gestionar tareas. Interfaz intuitiva construida con Angular 21.

## 🎯 Características

- ✨ **Interfaz moderna y responsive** - Diseño bonito con gradientes y animaciones suaves
- 📝 **Crear tareas** - Añade nuevas tareas con título y descripción
- ✓ **Marcar como completadas** - Marca tareas como hechas con un click
- 🗑️ **Eliminar tareas** - Elimina tareas que ya no necesitas
- 🔍 **Filtrar tareas** - Visualiza todas, pendientes o completadas
- 📊 **Estadísticas en tiempo real** - Ve el total, pendientes y completadas
- 💾 **Sincronización en vivo** - Se conecta con la API REST para sincronizar datos

## 🚀 Configuración y Uso

### Requisitos previos
- Node.js 18+
- npm 10+
- Angular CLI 21

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

### Build para producción

```bash
npm run build
```

## 🔌 Configuración de la API

Por defecto, la aplicación se conecta a:
```
http://localhost:8080/tareas
```

Para cambiar la URL de la API, edita el archivo `src/app/services/tarea.service.ts`:

```typescript
private apiUrl = 'http://tu-api:puerto/tareas';
```

## 📱 Endpoints de la API esperados

La aplicación consume los siguientes endpoints:

- `GET /tareas` - Obtener todas las tareas
- `POST /tareas` - Crear una nueva tarea
- `PUT /tareas/{id}/done` - Marcar tarea como completada
- `DELETE /tareas/{id}` - Eliminar una tarea

### Estructura de una Tarea

```json
{
  "id": 1,
  "titulo": "Implementar endpoint REST",
  "descripcion": "Crear un endpoint para obtener todas las tareas",
  "completada": false
}
```

## 🎨 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   └── lista-tareas/          # Componente principal
│   │       ├── lista-tareas.component.ts
│   │       ├── lista-tareas.component.html
│   │       └── lista-tareas.component.css
│   ├── services/
│   │   └── tarea.service.ts       # Servicio para la API
│   ├── app.ts
│   ├── app.html
│   ├── app.css
│   ├── app.config.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```

## 🎨 Características del Diseño

- **Gradient de fondo**: Gradiente morado elegante (667eea → 764ba2)
- **Cards modernas**: Sombras y efectos hover suaves
- **Animaciones**: Transiciones fluidas en todas las interacciones
- **Responsive**: Se adapta perfectamente a móvil, tablet y desktop
- **Accesibilidad**: Colores con buen contraste y etiquetas HTML semánticas

## 🔧 Desarrollo

### Tests

```bash
npm test
```

### Linting

La configuración incluye Prettier para formateo automático.

## 🌐 CORS

Si tienes problemas de CORS, asegúrate de que tu API backend está configurada para permitir solicitudes desde `http://localhost:4200`.

## 📝 Licencia

Este proyecto es parte del curso de formación con Quarkus Native.
