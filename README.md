# Frontend - Microservices App

Frontend desarrollado con Vite + React para el sistema de gestión de productos y categorías.

## Tecnologías

- **React 18**
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación
- **Axios** - Cliente HTTP

## Requisitos

- Node.js 16+
- npm o yarn
- Backend de microservicios corriendo (API Gateway en puerto 8080)

## Instalación

```bash
npm install
```

## Configuración

El frontend se conecta al API Gateway en `http://localhost:8080`. Si necesitas cambiar esta URL, edita el archivo `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080';
```

## Ejecución

### Modo desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### Build para producción

```bash
npm run build
```

### Preview del build

```bash
npm run preview
```

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.jsx            # Página principal
│   │   ├── Home.css
│   │   ├── Categorias.jsx      # Gestión de categorías
│   │   ├── Categorias.css
│   │   └── Productos.jsx       # Gestión de productos
│   ├── services/
│   │   └── api.js              # Configuración de Axios y endpoints
│   ├── App.jsx                 # Componente principal con rutas
│   ├── App.css
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Estilos globales
├── package.json
└── vite.config.js
```

## Funcionalidades

### Categorías
- Listar todas las categorías
- Crear nueva categoría
- Editar categoría existente
- Eliminar categoría

### Productos
- Listar todos los productos
- Crear nuevo producto
- Editar producto existente
- Eliminar producto
- Asignar categoría a producto

## API Endpoints

Todos los endpoints pasan por el API Gateway (`http://localhost:8080`):

- `GET /api/categorias` - Listar categorías
- `POST /api/categorias` - Crear categoría
- `GET /api/categorias/{id}` - Obtener categoría por ID
- `PUT /api/categorias/{id}` - Actualizar categoría
- `DELETE /api/categorias/{id}` - Eliminar categoría

- `GET /api/productos` - Listar productos
- `POST /api/productos` - Crear producto
- `GET /api/productos/{id}` - Obtener producto por ID
- `PUT /api/productos/{id}` - Actualizar producto
- `DELETE /api/productos/{id}` - Eliminar producto

## CORS

Asegúrate de que el backend tenga configurado CORS para permitir peticiones desde `http://localhost:5173`.

Añade esta dependencia en los `pom.xml` de tus servicios:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

Y esta configuración en tus servicios:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173")
                        .allowedMethods("GET", "POST", "PUT", "DELETE")
                        .allowedHeaders("*");
            }
        };
    }
}
```
