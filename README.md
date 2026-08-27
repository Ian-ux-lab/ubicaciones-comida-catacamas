# 🍽️ Lugares Comida UNAG

Directorio web rápido, minimalista y responsivo para descubrir los mejores restaurantes, comedores y antojitos cerca de la **UNAG (Universidad Nacional de Agricultura)** en Catacamas, Olancho, con enlaces directos a Google Maps y generador de códigos QR.

---

## ✨ Características

- ⚡ **Rápido y Minimalista**: Construido con HTML5, CSS3 moderno y JS modular sin frameworks pesados.
- 📱 **100% Responsivo**: Diseñado primero para móviles (ideal para escanear QR) y optimizado para pantallas de escritorio.
- 🗺️ **Google Maps Integrado**: Cada restaurante cuenta con botón directo para abrir la ruta en Google Maps.
- 🎲 **Ruleta "¿Qué comemos hoy?"**: Selector aleatorio interactivo con animación y confeti para cuando no te decides.
- 📲 **Generador de Códigos QR**: Genera y descarga códigos QR para imprimir en mesas, afiches o compartir por WhatsApp.
- 🔍 **Búsqueda Instantánea**: Filtra por categorías (Almuerzos, Típicos, Hamburguesas, etc.) o por palabras clave.
- 🌙 **Modo Claro / Oscuro**: Adaptable a la preferencia del sistema o conmutable con un toque.
- 💾 **Agregar Restaurantes**: Posibilidad de añadir nuevos lugares directamente desde la interfaz con guardado local.

---

## 🚀 Cómo Ejecutar en Local

Tienes 3 opciones disponibles según tu preferencia:

### Opción 1: Con PHP Artisan (Servidor Integrado en Red y Móviles)
```bash
php artisan serve
# o accesible en toda tu red local (móviles / laptops):
php artisan serve --host=0.0.0.0 --port=8000
```

### Opción 2: Con Bun (Desarrollo con Recarga Ultrarrápida)
```bash
# 1. Instalar dependencias (si es primera vez)
bun install

# 2. Iniciar servidor Vite
bun dev
```

### Opción 3: Con NPM / Node.js
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## 🌐 Cómo Desplegar en Vercel

Este proyecto ya incluye el archivo [`vercel.json`](./vercel.json) configurado para despliegue estático automático.

### Opción 1: Conectar Repositorio en Vercel (Recomendado)
1. Sube tu código a GitHub.
2. Ve a [vercel.com](https://vercel.com) e inicia sesión.
3. Haz clic en **"Add New..."** -> **"Project"** e importa tu repositorio `lugares-comidaUNAG`.
4. Vercel detectará la configuración de **Vite** automáticamente:
   - **Framework Preset**: Vite
   - **Build Command**: `vite build`
   - **Output Directory**: `dist`
5. Haz clic en **Deploy** y ¡listo en 15 segundos!

### Opción 2: Usando Vercel CLI
```bash
npx vercel
```

---

## 📁 Estructura del Código

- [`index.html`](./index.html): Estructura semántica, accesibilidad y modales.
- [`src/style.css`](./src/style.css): Sistema de diseño, temas claro/oscuro y micro-animaciones.
- [`src/main.js`](./src/main.js): Lógica de filtros, búsqueda, ruleta y modales.
- [`src/data/places.js`](./src/data/places.js): Lista editable de restaurantes y categorías de la UNAG.
- [`src/utils/qr.js`](./src/utils/qr.js): Motor de renderizado y descarga de códigos QR.
