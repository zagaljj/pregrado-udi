# Specification: Careers Section

## 1. Functional Requirements

### 1.1 Data Representation
- **REQ-1.1.1**: Each career MUST display its name, school (Escuela), and a short description or highlight.
- **REQ-1.1.2**: Careers MUST be grouped by their respective Schools.

### 1.2 Interactivity
- **REQ-1.2.1**: Career cards MUST respond to hover states with a visual elevation effect.
- **REQ-1.2.2**: The primary color (Red UDI) MUST be used for badges indicating the School.

## 2. Scenarios

### Scenario 2.1: Career Grid Layout
- **GIVEN** the user scrolls to the "Nuestras Carreras" section
- **WHEN** the section is in view
- **THEN** it MUST render a grid of cards responsive to screen size (1 col mobile, 2 col tablet, 3-4 col desktop).

### Scenario 2.2: Career Card Hover
- **GIVEN** a career card
- **WHEN** the user hovers over the card
- **THEN** the image MUST scale up slightly (zoom effect).
- **AND** a "Ver plan de estudios" button MUST become visible or more prominent.

### Scenario 2.3: Highlighted Program (Gastronomy)
- **GIVEN** the "Gastronomía y Gestión de Restaurantes" career
- **WHEN** rendered in the grid
- **THEN** it MAY occupy double the width (feature card) to highlight the 'Restaurante Escuela' diferencial.
