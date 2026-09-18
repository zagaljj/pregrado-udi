# Technical Design: UDI Modular Vanilla

## 1. Architecture Overview
We will implement a **Component-Based Vanilla JS** architecture. Each UI element (Navbar, Hero, etc.) will be its own module in `src/components/`, containing its logic and scoped styles if possible (though we'll use a global design system for consistency).

## 2. File Structure
```text
src/
├── components/         # Reusable JS components
│   ├── Navbar.js
│   ├── Hero.js
│   └── Footer.js
├── styles/             # Global CSS
│   ├── variables.css   # Design Tokens (Colores, Tipografía)
│   ├── reset.css       # CSS Reset
│   └── main.css        # Layout y utilidades
├── utils/              # Funciones auxiliares (animations, scroll handlers)
│   └── dom.js
├── main.js             # Punto de entrada
└── index.css           # Estilos de entrada
```

## 3. Design Tokens (CSS Custom Properties)
```css
:root {
  --color-primary: #D31011;
  --color-primary-dark: #A50D0D;
  --color-black: #000000;
  --color-gray-dark: #333333;
  --color-gray-light: #F5F5F5;
  --color-white: #FFFFFF;
  
  --font-main: 'Montserrat', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 32px;
  --spacing-xl: 64px;
  
  --transition-smooth: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --glass-bg: rgba(255, 255, 255, 0.8);
  --glass-blur: blur(10px);
}
```

## 4. Component Implementation Strategy
- **Navbar**: Will listen to scroll events to toggle a `.scrolled` class.
- **Hero**: Will use CSS keyframes for the initial load animation.
- **Main.js**: Will orchestrate the initialization of all components.

## 5. Deployment & Build
- Using **Vite** for fast HMR and optimized production build (minification, asset hashing).
