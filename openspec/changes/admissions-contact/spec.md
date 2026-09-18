# Specification: Admissions & Contact

## 1. Functional Requirements

### 1.1 Admissions Timeline
- **REQ-1.1.1**: The timeline MUST display 5 distinct steps: 1. Solicitá Info, 2. Entrevista, 3. Documentación, 4. PSA, 5. Inscripción.
- **REQ-1.1.2**: Each step MUST include a title and a short explanatory text.

### 1.2 Contact Form
- **REQ-1.2.1**: The form MUST include fields for Name, Email, Phone, and Career of interest.
- **REQ-1.2.2**: ALL fields MUST be validated before submission.
- **REQ-1.2.3**: Upon submission, a success message MUST be displayed without refreshing the page.

### 1.3 Communication Channels
- **REQ-1.3.1**: A floating WhatsApp button MUST be visible on all pages, linking to the official UDI number.
- **REQ-1.3.2**: The footer/contact section MUST display the physical address and office hours.

## 2. Scenarios

### Scenario 2.1: Step Animation
- **GIVEN** a user scrolls to the Admissions section
- **WHEN** the timeline enters the viewport
- **THEN** the steps MUST animate sequentially (staggered fade-in).

### Scenario 2.2: Form Validation
- **GIVEN** a user enters an invalid email address
- **WHEN** the user tries to submit the form
- **THEN** the email field MUST show a red border.
- **AND** an error message MUST appear.

### Scenario 2.3: Mobile Responsiveness
- **GIVEN** a mobile viewport
- **WHEN** viewing the Admissions timeline
- **THEN** the timeline MUST switch to a vertical layout for better readability.
