# 📋 Documentación del Frontend de Tareas

## Descripción General

Este es un **Single Page Application (SPA)** moderno construido con **Angular 21** que proporciona una interfaz visual hermosa e intuitiva para interactuar con una API REST de gestión de tareas.

## 🎨 Diseño Visual

### Paleta de Colores
- **Gradiente Principal**: Púrpura (667eea → 764ba2)
- **Verde (Completadas)**: #10b981
- **Naranja (Pendientes)**: #f59e0b
- **Rojo (Eliminar)**: #ef4444
- **Blanco**: Para contrast y legibilidad

### Componentes Visuales

1. **Header**: Título y descripción con gradiente de fondo
2. **Tarjetas de Estadísticas**: Totales, pendientes, completadas
3. **Filtros**: Botones para filtrar por estado
4. **Formulario de Creación**: Modal para crear nuevas tareas
5. **Lista de Tareas**: Grid de tarjetas con acciones
6. **Estados Vacíos**: Mensajes amigables cuando no hay tareas

## 🔧 Arquitectura Técnica

### Estructura de Componentes

```
App (Componente Raíz)
└── ListaTareasComponent
    ├── Servicio: TareaService
    ├── Template HTML
    ├── Lógica TypeScript
    └── Estilos CSS
```

### Flujo de Datos

```
Componente ListaTareas
    ↓
[Crear/Leer/Actualizar/Eliminar]
    ↓
Servicio TareaService
    ↓
HttpClient
    ↓
API REST (Backend)
    ↓
BehaviorSubject (Estado Reactivo)
    ↓
Template (actualización automática)
```

## 📝 Funcionalidades Principales

### 1. Listar Tareas (`GET /tareas`)
- Carga automáticamente al iniciar la aplicación
- Actualiza el estado reactivo
- Manejo de errores con mensajes al usuario

### 2. Crear Tarea (`POST /tareas`)
- Formulario modal con validación
- Campos: título (requerido) y descripción (opcional)
- Actualiza la lista automáticamente

### 3. Marcar Completada (`PUT /tareas/{id}/done`)
- Checkbox para cada tarea
- Feedback visual inmediato
- Cambio de estado en la API

### 4. Eliminar Tarea (`DELETE /tareas/{id}`)
- Confirmación antes de eliminar
- Remueve de la lista automáticamente
- Manejo de errores

### 5. Filtrado de Tareas
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas no completadas
- **Completadas**: Solo tareas completadas

## 🎯 Interactividad

### Animaciones
- **Entrada**: Fade in y slide up al cargar
- **Hover**: Elevación y cambio de sombra
- **Transiciones**: 0.3-0.8 segundos suaves

### Feedback del Usuario
- **Loading**: Spinner mientras se procesan solicitudes
- **Deshabilitados**: Botones deshabilitados durante carga
- **Confirmaciones**: Dialogo para acciones destructivas

## 🔌 Integración con API

### Configuración
El archivo `src/environments/environment.ts` contiene:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080',
  apiEndpoint: '/tareas'
};
```

### Headers Esperados
- Content-Type: application/json
- Acepta CORS desde localhost:4200

### Manejo de Errores
- Logs en consola para debugging
- Alertas al usuario en caso de errores
- Reintentos automáticos en algunas operaciones

## 📱 Responsividad

### Breakpoints
- **Desktop**: Ancho completo, grid de 3 columnas de stats
- **Tablet**: Grid de 2 columnas, fuente ligeramente reducida
- **Mobile**: Grid de 1 columna, botones full-width

### Características Responsive
- Flex layouts para adaptación automática
- Media queries para ajustes específicos
- Touch-friendly con tamaños de botón adecuados

## 🚀 Performance

### Optimizaciones
- **OnPush Change Detection**: Cuando se implemente
- **Lazy Loading**: Posible para módulos futuros
- **CSS optimizado**: Sin bloat, estilos críticos inline

### Recursos
- **Bundle size**: ~200KB (Angular + RxJS)
- **Network**: Solicitudes HTTP optimizadas
- **DOM**: Uso de *ngIf y *ngFor eficientes

## ♿ Accesibilidad

### Características de A11y
- Etiquetas HTML semánticas
- Contraste de color WCAG AA
- Atributos aria-label donde necesario
- Navegación por teclado funcional

## 🔒 Seguridad

### Consideraciones
- **XSS Prevention**: Angular sanitiza automáticamente
- **CSRF**: Depende de configuración del backend
- **Validación**: Validación de entrada en cliente
- **HTTPS**: Recomendado en producción

## 📦 Dependencias

### Angular Core
- @angular/common
- @angular/core
- @angular/forms
- @angular/platform-browser
- @angular/router

### RxJS
- Observables y Subjects
- Operadores como `tap`, `filter`, `map`

## 🧪 Testing (Futuro)

Estructura lista para:
- Unit tests con Vitest
- Component tests
- E2E tests con Cypress/Playwright

## 📚 Archivos Clave

| Archivo | Descripción |
|---------|-------------|
| `lista-tareas.component.ts` | Lógica y estado del componente |
| `lista-tareas.component.html` | Template y binding de datos |
| `lista-tareas.component.css` | Estilos responsivos y animaciones |
| `tarea.service.ts` | Lógica de API y estado reactivo |
| `environment.ts` | Configuración por entorno |

## 🎓 Conceptos Angular Aplicados

- ✅ Components standalone
- ✅ Dependency Injection
- ✅ Reactive Programming (RxJS)
- ✅ Two-way binding (ngModel)
- ✅ Property binding
- ✅ Event binding
- ✅ Structural directives (*ngIf, *ngFor)
- ✅ Pipes (titlecase)
- ✅ HttpClient
- ✅ Services

## 🔄 Ciclo de Desarrollo

1. **Inicio**: Cargar tareas al ngOnInit
2. **Interacción**: Usuario crea/completa/elimina
3. **API Call**: Servicio realiza solicitud HTTP
4. **Actualización**: BehaviorSubject notifica cambios
5. **Renderizado**: Componente actualiza template
6. **Visual**: Animaciones y feedback al usuario

## 🎯 Próximas Mejoras Sugeridas

- [ ] Paginación de tareas
- [ ] Búsqueda en tiempo real
- [ ] Ordenamiento por fecha/prioridad
- [ ] Categorías de tareas
- [ ] Subtareas
- [ ] Comentarios en tareas
- [ ] Sistema de notificaciones
- [ ] PWA (Progressive Web App)
- [ ] Darkmode
- [ ] Internacionalización (i18n)

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2025  
**Desarrollado para**: Formación Quarkus Native
