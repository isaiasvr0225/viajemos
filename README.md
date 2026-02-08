# Viajemos - Car Rental Platform

Prueba tecnica de maquetacion Front-End usando **React/Next.js**, **Clean Architecture** y **Atomic Design**.

## Tecnologias Utilizadas

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estatico
- **Sass (SCSS)** - Preprocesador CSS con modulos
- **Atomic Design** - Arquitectura de componentes (atoms, molecules, organisms, templates)
- **Clean Architecture** - Separacion de capas (domain, infrastructure)

## Estructura del Proyecto

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Pagina principal
│
├── components/                   # Atomic Design
│   ├── atoms/                   # Componentes basicos
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Icon/
│   │   ├── Rating/
│   │   └── Text/
│   │
│   ├── molecules/               # Combinaciones de atomos
│   │   ├── CarSpecs/
│   │   ├── InsuranceOption/
│   │   ├── PriceDisplay/
│   │   └── ProviderInfo/
│   │
│   ├── organisms/               # Componentes complejos
│   │   ├── CarCard/
│   │   ├── CarList/
│   │   ├── Header/
│   │   └── Sidebar/
│   │
│   └── templates/               # Layouts de pagina
│       └── MainLayout/
│
├── domain/                       # Clean Architecture - Entidades
│   └── entities/
│       ├── Car.ts
│       ├── Provider.ts
│       └── Rental.ts
│
├── infrastructure/               # Clean Architecture - Datos
│   └── data/
│       └── mockCars.ts
│
└── styles/                       # Design System
    ├── abstracts/
    │   ├── _mixins.scss         # Mixins reutilizables
    │   └── _variables.scss      # CSS Custom Properties
    │
    ├── base/
    │   └── _reset.scss          # Reset CSS
    │
    ├── tokens/                  # Design Tokens
    │   ├── _breakpoints.scss    # Breakpoints responsive
    │   ├── _colors.scss         # Paleta de colores
    │   ├── _spacing.scss        # Espaciados y sombras
    │   └── _typography.scss     # Tipografia
    │
    └── globals.scss             # Estilos globales
```

## Design Tokens

Los design tokens estan definidos en `src/styles/tokens/`:

- **Colores**: Primarios, secundarios, semanticos, fondos, textos, bordes
- **Tipografia**: Familias, tamanos, pesos, line-heights
- **Espaciados**: Escala de spacing, paddings, margins, border-radius
- **Breakpoints**: Mobile first (xs, sm, md, lg, xl, 2xl)

## Caracteristicas Implementadas

- [x] Maquetacion responsive (mobile first)
- [x] HTML5 semantico
- [x] Componentes funcionales de React
- [x] SCSS con variables, mixins y anidacion controlada
- [x] Design tokens consumidos en todos los estilos
- [x] Accesibilidad basica (roles, labels, contraste)
- [x] Uso de Next.js Image y Link
- [x] 'use client' donde es necesario
- [x] Animaciones CSS sutiles (hover, fade-in, transiciones)
- [x] Tests unitarios con cobertura >= 80%

## Tests Unitarios

El proyecto cuenta con **329 tests** distribuidos en **19 suites** usando **Jest** + **React Testing Library**.

### Cobertura

| Metrica | Cobertura |
|---------|-----------|
| Statements | 99.15% |
| Branches | 99.07% |
| Functions | 100% |
| Lines | 100% |

### Estructura de Tests

Cada componente tiene su archivo de test colocado junto al componente:

```
src/
├── components/
│   ├── atoms/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.test.tsx
│   │   ├── Badge/Badge.test.tsx
│   │   ├── Icon/Icon.test.tsx
│   │   ├── Rating/Rating.test.tsx
│   │   └── Text/Text.test.tsx
│   │
│   ├── molecules/
│   │   ├── CarSpecs/CarSpecs.test.tsx
│   │   ├── CategoryHeader/CategoryHeader.test.tsx
│   │   ├── InsuranceOption/InsuranceOption.test.tsx
│   │   ├── PriceDisplay/PriceDisplay.test.tsx
│   │   └── ProviderInfo/ProviderInfo.test.tsx
│   │
│   ├── organisms/
│   │   ├── CarCard/CarCard.test.tsx
│   │   ├── CarList/CarList.test.tsx
│   │   ├── Header/Header.test.tsx
│   │   └── Sidebar/Sidebar.test.tsx
│   │
│   └── templates/
│       └── MainLayout/MainLayout.test.tsx
│
├── domain/entities/
│   ├── Car.test.ts
│   ├── Provider.test.ts
│   └── Rental.test.ts
│
└── infrastructure/data/
    └── mockCars.test.ts
```

### Que se testea

- **Atoms**: Renderizado, variantes, props, accesibilidad, eventos
- **Molecules**: Renderizado condicional, formateo de precios (Intl), interacciones
- **Organisms**: Composicion de componentes, callbacks, estados vacios
- **Templates**: Layout condicional (sidebar, topContent)
- **Domain**: Validacion de entidades y constantes exportadas
- **Infrastructure**: Integridad de datos mock

### Comandos

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con reporte de cobertura
npm run test:coverage
```

## Instalacion y Ejecucion

### Requisitos Previos

- Node.js 18+
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd viajemos
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

### Otros comandos

```bash
# Build de produccion
npm run build

# Iniciar servidor de produccion
npm start

# Linting
npm run lint

# Tests
npm test

# Tests con cobertura
npm run test:coverage
```

## Arquitectura

### Atomic Design

- **Atoms**: Componentes indivisibles (Button, Icon, Text, Badge, Rating)
- **Molecules**: Grupos de atomos (CarSpecs, PriceDisplay, InsuranceOption)
- **Organisms**: Secciones de UI complejas (Header, Sidebar, CarCard, CarList)
- **Templates**: Layouts de pagina (MainLayout)

### Clean Architecture

- **Domain/Entities**: Modelos de dominio (Car, Provider, Rental)
- **Infrastructure/Data**: Implementaciones concretas (mock data, APIs)

## Responsive Design

La aplicacion utiliza un enfoque **mobile first** con los siguientes breakpoints:

| Breakpoint | Min-width | Descripcion |
|------------|-----------|-------------|
| xs | 0px | Mobile pequeno |
| sm | 576px | Mobile grande |
| md | 768px | Tablet |
| lg | 992px | Desktop |
| xl | 1200px | Desktop grande |
| 2xl | 1400px | Desktop extra grande |

## Licencia

Este proyecto es una prueba tecnica con fines educativos.
