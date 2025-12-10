# 🎸 MetalRock Store - Tienda de Música Rock y Metal

Una tienda online moderna de música Rock, Metal y sus variantes (Symphonic Metal, Death Metal, Thrash Metal, etc.) construida con React, TypeScript y CSS.

## ✨ Características Principales

### 🎯 Temática y Diseño
- **Diseño Oscuro Profesional**: Tema oscuro optimizado para tiendas de música rock/metal
- **Responsive Design**: Funciona perfectamente en navegadores web y dispositivos móviles
- **Animaciones Suaves**: Transiciones y efectos visuales profesionales

### 🌍 Multiidioma
- Soporte para **Español e Inglés**
- Cambio de idioma en tiempo real sin recargar la página
- Persistencia en localStorage

### 🌓 Tema Claro/Oscuro
- Cambio de tema con un botón en el navegador
- Tema oscuro por defecto (perfecto para rock/metal)
- Persistencia en localStorage

### 📱 Navegación Responsive
- Menú hamburguesa en dispositivos móviles
- Navegación completa en desktop
- Logo con temática metal

### 🎭 Páginas Principales

#### 1. **Home** (`/`)
- Banner con transiciones automáticas (3+ imágenes)
- 3 categorías de géneros principales
- Call-to-action para explorar y comprar

#### 2. **Géneros** (`/services`)
- Catálogo completo de géneros metal y rock:
  - Heavy Metal 🎸
  - Symphonic Metal 🎼
  - Death Metal
  - Thrash Metal ⚡
  - Rock Alternativo
  - Power Metal 🔥
- Tarjetas con descripción e información
- Sección de razones por qué elegir MetalRock Store

#### 3. **Compra** (`/form`)
- Formulario de carrito de compra
- Campos: Nombre, Email, Teléfono, Comentarios/Productos
- Validación de formulario
- Datos guardados en localStorage
- Mensaje de éxito

#### 4. **Datos de Compra** (Ver datos guardados)
- Visualización de todas las compras realizadas
- Información detallada de cada compra con timestamp
- Opción de eliminar compras individuales
- Opción de limpiar todo el histórico

#### 5. **Contacto** (`/contact`)
- Información de contacto completa
- Formulario de contacto rápido
- Información del equipo
- Ubicación y horario

### 🎨 Componentes Reutilizables

- **Card**: Tarjetas versátiles para mostrar información
- **Button**: Botones con 3 variantes (primary, secondary, accent)
- **FormInput**: Componente de entrada de formulario con validación
- **Banner**: Banner con transiciones automáticas y navegación manual
- **Navigation**: Menú responsive con soporte multiidioma
- **Footer**: Pie de página con links sociales

## 🛠️ Stack Tecnológico

- **Frontend Framework**: React 19
- **Lenguaje**: TypeScript
- **Enrutamiento**: React Router v7
- **Internacionalización**: i18next
- **Estilos**: CSS3 puro (sin librerías CSS)
- **Build Tool**: Vite
- **Almacenamiento**: localStorage

## 📋 Requisitos Cumplidos

✅ Diseño responsive (web y móvil)  
✅ Construido con TypeScript y CSS  
✅ 4 páginas funcionales con menú  
✅ Menú responsive con hamburguesa  
✅ Rutas y navegabilidad completa  
✅ 6 componentes reutilizables  
✅ Cambio de idioma (ES/EN)  
✅ Cambio de tema (Claro/Oscuro)  
✅ Banner con transiciones (3+ imágenes)  
✅ Formulario de compra funcional  
✅ Página de datos con eliminación y limpieza  

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 16+ y npm

### Instalación

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>

# Entrar en el directorio
cd inf460-proyecto

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# El servidor estará disponible en http://localhost:5173/
```

### Compilación

```bash
# Compilar para producción
npm run build

# Ver la compilación localmente
npm run preview
```

## 📂 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navigation.tsx   # Menú responsivo
│   ├── Footer.tsx       # Pie de página
│   ├── Banner.tsx       # Banner con transiciones
│   ├── Card.tsx         # Tarjeta versátil
│   ├── Button.tsx       # Botón personalizable
│   └── FormInput.tsx    # Input de formulario
├── pages/               # Páginas principales
│   ├── Home.tsx         # Página de inicio
│   ├── Services.tsx     # Catálogo de géneros
│   ├── FormPage.tsx     # Formulario de compra
│   ├── ViewData.tsx     # Visualización de datos
│   └── Contact.tsx      # Página de contacto
├── types/               # Tipos TypeScript
│   └── index.ts         # Tipos globales
├── App.tsx              # Componente principal
├── i18n.ts              # Configuración de i18n
├── index.css            # Estilos globales
└── main.tsx             # Punto de entrada
```

## 🎨 Paleta de Colores

- **Principal**: Rojo Metal (#ff1744)
- **Secundario**: Dorado (#ffc400)
- **Acentuado**: Verde Neón (#1de9b6)
- **Fondo**: Azul Oscuro (#0a0e27)
- **Tarjetas**: Azul Noche (#1a1f3a)

## 💾 Almacenamiento de Datos

Los datos de compra se guardan en el navegador usando localStorage:
- Clave: `formSubmissions`
- Formato: JSON Array
- Persistencia: Mientras el navegador guarde el localStorage

## 🔧 Configuración de i18n

El idioma se persiste en localStorage con la clave `language`. El idioma por defecto es Español (es).

## 🎵 Nota sobre Imágenes

El proyecto usa gradientes CSS para las imágenes del banner. Si deseas añadir imágenes reales:

1. Coloca las imágenes en `src/assets/`
2. Importa las imágenes en el componente `Banner.tsx`
3. Pasa las URLs a través de la prop `images`

Ejemplo:
```tsx
<Banner
  title="Título"
  images={[
    require('../assets/image1.jpg'),
    require('../assets/image2.jpg'),
    require('../assets/image3.jpg')
  ]}
/>
```

## 🎸 Características Especiales

### Paleta de Colores Metal/Rock
- Rojo vibrante para llamadas a acción
- Dorado para acentos y elementos secundarios
- Verde neón para elementos interactivos
- Fondo azul oscuro casi negro para máximo contraste

### Efectos Visuales
- Glow effect en botones al pasar el ratón
- Animaciones de flotación en tarjetas
- Transiciones suaves en todos los elementos
- Shadows y depth para elementos glassmorphism

### Tipografía
- Letras mayúsculas en botones y títulos (estilo metal)
- Espaciado de letras aumentado para textos principales
- Fuentes Sans-serif limpias y modernas

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Keep Rocking! 🤘** 

Para más información sobre el proyecto o reportar issues, contacta con el equipo de MetalRock Store.
