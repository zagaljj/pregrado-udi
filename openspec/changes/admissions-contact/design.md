# Technical Design: Conversion Flow

## 1. Admissions Timeline Component
- **AdmissionsSection.js**: Renders the timeline structure.
- **Data Driven**: Steps will be stored in a local constant for easy updates.
- **Styling**: Using CSS counters or custom SVG markers for step numbering.

## 2. Contact Form Component
- **ContactSection.js**: Contains the form and the contact info sidebar.
- **Validation Utility**: A small `src/utils/validation.js` to handle email and phone patterns.
- **Submission**: Mock submission using `fetch` or a simple `setTimeout` to simulate API behavior.

## 3. Global UI Elements
- **WhatsAppButton.js**: A fixed position component (bottom-right).
- **Icons**: Custom SVGs for Phone, Email, Location to avoid external dependencies and keep performance high.

## 4. Visual Language
- **Timeline Line**: 2px solid Gray-light, turning Red as the user scrolls (progress bar effect).
- **Form Inputs**: Transparent background with white bottom border, turning Red on focus/error.
