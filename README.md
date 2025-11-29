# 🥛 Reina Cremavena - Página Web de Producto

Una página web minimalista, creativa e interactiva para visualizar el producto Reina Cremavena, desarrollada con Next.js 15 y Tailwind CSS.

## ✨ Características

### Diseño
- **Minimalista**: Interfaz limpia y enfocada en el producto
- **Creativo**: Animaciones suaves y elementos interactivos
- **Responsivo**: Optimizado para todos los dispositivos
- **Paleta de colores**: Basada en los colores del producto (crema, azul marino, dorado)

### Funcionalidades
- **Navegación suave**: Scroll animado entre secciones
- **Menú móvil**: Interfaz adaptativa para dispositivos móviles
- **Formulario de contacto**: Sistema completo de contacto con validaciones
- **Galería interactiva**: Showcase del producto con imágenes intercambiables
- **Testimonios**: Sección de reseñas de clientes
- **Estadísticas animadas**: Contadores que se animan al aparecer en pantalla
- **Botones flotantes**: Acceso rápido a contacto y scroll al inicio

### Secciones
1. **Hero Section**: Presentación principal del producto
2. **Productos**: Características principales interactivas
3. **Galería**: Showcase visual del producto
4. **Beneficios**: Ventajas nutricionales y de calidad
5. **Testimonios**: Opiniones de clientes
6. **Estadísticas**: Números destacados de la empresa
7. **Contacto**: Formulario completo con información de contacto

## 🚀 Tecnologías Utilizadas

- **Next.js 15** - Framework React con Turbopack
- **React 19** - Biblioteca de JavaScript
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework CSS utilitario
- **CSS Custom Properties** - Variables CSS personalizadas

## 📦 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [URL_DEL_REPO]

# Navegar al directorio
cd reina_productos

# Instalar dependencias
npm install
```

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000` (o puerto alternativo si está ocupado).

### Construcción
```bash
# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🎨 Paleta de Colores

Basada en el producto Reina Cremavena:

```css
:root {
  --cream: #f4f1e8;        /* Color crema principal */
  --cream-light: #f8f5ed;  /* Crema claro */
  --cream-dark: #ede7d9;   /* Crema oscuro */
  --gold: #d4af37;         /* Dorado del logo */
  --gold-dark: #b8941f;    /* Dorado oscuro */
  --navy: #1a365d;         /* Azul marino */
  --navy-light: #2c5282;   /* Azul marino claro */
  --gray: #4a5568;         /* Gris para texto */
}
```

## 📱 Funcionalidades del Formulario de Contacto

- **Campos validados**: Nombre, email, teléfono, asunto y mensaje
- **Selectores personalizados**: Asuntos predefinidos (información, distribución, calidad, etc.)
- **Estados visuales**: Loading, success y error
- **Responsive**: Adaptado para móviles y desktop
- **Información de contacto**: Email, teléfono y ubicación incluidos

## 🔧 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── ContactForm.tsx      # Formulario de contacto
│   │   ├── MobileMenu.tsx       # Menú para móviles
│   │   ├── ScrollToTop.tsx      # Botones flotantes
│   │   ├── StatsSection.tsx     # Estadísticas animadas
│   │   └── ProductGallery.tsx   # Galería del producto
│   ├── globals.css              # Estilos globales
│   ├── layout.tsx              # Layout principal
│   └── page.tsx                # Página principal
├── public/
│   └── product-hero.svg        # Imagen del producto
└── [archivos de configuración]
```

## 🎯 Características Interactivas

### Animaciones
- **Float**: Producto flotante en el hero
- **Fade in up**: Aparición suave de elementos
- **Hover effects**: Transformaciones al pasar el cursor
- **Scale effects**: Efectos de escala en botones y tarjetas

### Interactividad
- **Feature selector**: Click para cambiar información destacada
- **Gallery selector**: Navegación por imágenes del producto  
- **Smooth scrolling**: Navegación suave entre secciones
- **Form validation**: Validación en tiempo real del formulario

## 📞 Información de Contacto (Placeholder)

- 📧 Email: info@reinacremavena.com
- 📞 Teléfono: +1 (555) 123-4567
- 📍 Ubicación: Ciudad, País

## 🤝 Contribución

Este proyecto fue desarrollado como una solución completa para la visualización del producto Reina Cremavena. Para modificaciones o mejoras:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

**Desarrollado con ❤️ para Reina Cremavena**
