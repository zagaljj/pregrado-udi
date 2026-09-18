# Technical Design: Career Grid System

## 1. Data Model
We will use a central data file `src/data/careers.js` to manage the programs.
```javascript
export const careers = [
  {
    id: 'sistemas',
    name: 'Ingeniería de Sistemas',
    school: 'Ingeniería',
    description: 'Lidera la transformación digital.',
    image: '/images/careers/sistemas.jpg',
    featured: false
  },
  // ... more careers
];
```

## 2. Component Structure
- **CareersSection.js**: Main section container, responsible for looping through the data and rendering the grid.
- **CareerCard.js**: Stateless component that takes career data as props and returns the HTML/CSS structure.

## 3. Styling Logic
- **Grid**: Using CSS Grid for flexible layouts.
- **Cards**: `position: relative` with absolute overlays for the hover effects.
- **Badges**: School-specific colors (using CSS variables based on the school name).

## 4. Assets
- Career images will be placed in `public/images/careers/`.
- For the prototype, we will use high-quality Unsplash images or generated backgrounds.
