# Specification: Career Details

## 1. Functional Requirements

### 1.1 Dynamic Routing
- **REQ-1.1.1**: The application MUST detect URL hash changes (e.g., `#carrera/gastronomia`).
- **REQ-1.1.2**: If the hash matches a career ID, the Career Detail view MUST be rendered.
- **REQ-1.1.3**: If the hash is empty or `#`, the Home view MUST be restored.

### 1.2 Detail Content
- **REQ-1.2.1**: Each detail page MUST display:
  - Full Career Name.
  - Duration (e.g., "9 Semestres").
  - Degree Title (e.g., "Licenciatura en...").
  - Professional Profile description.
  - Curriculum/Malla Curricular overview.
- **REQ-1.2.2**: A "Volver" button MUST be present to return to the main list.

### 1.3 Interaction & Visuals
- **REQ-1.3.1**: Transitions between views MUST be smooth (fade-in or slide).
- **REQ-1.3.2**: The detail page MUST be fully responsive (mobile-first).

## 2. Scenarios

### Scenario 2.1: Navigation to Detail
- **GIVEN** a user is on the homepage
- **WHEN** the user clicks "Ver Carrera" on the "Gastronomía" card
- **THEN** the URL MUST change to `index.html#carrera/gastronomia`.
- **AND** the Gastronomy detail page MUST replace the home content.

### Scenario 2.2: Returning Home
- **GIVEN** a user is on a career detail page
- **WHEN** the user clicks the "Volver" button
- **THEN** the URL MUST change to `index.html#`.
- **AND** the full homepage MUST be re-rendered.
