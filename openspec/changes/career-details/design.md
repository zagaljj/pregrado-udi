# Technical Design: Dynamic Detail View

## 1. Data Structure Update
We will modify `src/data/careers.js` to include a `details` object for each career:
```javascript
{
  id: 'sistemas',
  // ... existing fields
  details: {
    duration: '9 Semestres',
    degree: 'Licenciatura en Ingeniería de Sistemas',
    profile: '...',
    curriculum: ['Prog I', 'Redes', ...]
  }
}
```

## 2. Router Implementation (`src/utils/router.js`)
- A simple `initRouter` function that listens to `hashchange`.
- Logic:
  - `const [page, id] = window.location.hash.slice(1).split('/');`
  - If `page === 'carrera'`, call `renderCareerDetail(id)`.
  - Otherwise, call `renderHome()`.

## 3. Detail Component (`src/components/CareerDetail.js`)
- **Header**: Large background with school color, title, and back button.
- **Info Grid**: 3-column grid for Duration, Degree, and Mode.
- **Content Sections**: Two-column layout for Profile and Curriculum.

## 4. Visual Transitions
- **Animation**: `view-fade` keyframe.
- When switching views:
  1. Add `fade-out` class to `#app`.
  2. Wait 300ms.
  3. Clear and re-render content.
  4. Add `fade-in` class.
