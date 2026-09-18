# Specification: UDI Core Structure

## 1. Requirements

### 1.1 Aesthetic & Visuals
- **REQ-1.1.1**: The site MUST use the Red (#D31011), Black (#000000), and White (#FFFFFF) palette.
- **REQ-1.1.2**: All interactive elements (buttons, links) MUST have smooth transitions (min 0.3s).
- **REQ-1.1.3**: The site MUST feature a Glassmorphism effect on the navigation bar when scrolled.

### 1.2 Performance & Responsiveness
- **REQ-1.2.1**: The site MUST be fully responsive (Mobile, Tablet, Desktop).
- **REQ-1.2.2**: Assets MUST be optimized for fast loading (Vite build).

## 2. Scenarios

### Scenario 2.1: Navigation Stickiness
- **GIVEN** a user is on the homepage
- **WHEN** the user scrolls down more than 50px
- **THEN** the navbar MUST become sticky
- **AND** apply a background blur effect with a subtle border.

### Scenario 2.2: Hero Section Impact
- **GIVEN** the initial page load
- **WHEN** the DOM is ready
- **THEN** the main headline "Lidera el futuro" MUST animate from bottom to top with an opacity fade.
- **AND** the primary call-to-action button MUST show a subtle pulse or glow effect to attract attention.

### Scenario 2.3: Mobile Menu
- **GIVEN** a viewport width less than 768px
- **WHEN** the user clicks the hamburger icon
- **THEN** a full-screen or side-drawer menu MUST appear with smooth transition.
- **AND** focus MUST be trapped within the menu for accessibility.
