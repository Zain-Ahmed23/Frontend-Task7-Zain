# Nexus Dashboard

Modern, responsive admin dashboard built with vanilla HTML/CSS/JS and Chart.js. It includes a collapsible sidebar, dark mode, charts, user table with search, mobile optimizations, and skeleton loading for fast perceived performance.

## Features
- Responsive layout with collapsible sidebar (desktop collapse, mobile drawer with overlay)
- Dark mode toggle with persisted preference (localStorage)
- Charts (line + doughnut) powered by Chart.js
- Global search and dedicated user table search
- Mobile-first search inside the sidebar
- Dropdowns for notifications and user menu
- Skeleton loading states for charts and the users table
- Smooth transitions and no horizontal overflow

## Tech Stack
- HTML5, CSS3, vanilla JavaScript
- Chart.js (via CDN)
- Font Awesome icons (via CDN)

## Getting Started
1. Clone or download the repository.
2. Open `index.html` directly in your browser, or serve locally (recommended):
   - With VS Code: use the Live Server extension
   - Or any static file server

No build step is required.

## Project Structure
```
Task 07/
  ├─ index.html     # Markup, layout, and component structure
  ├─ styles.css     # Theme variables, layout, components, skeletons, responsive rules
  └─ script.js      # Sidebar, dark mode, dropdowns, search, charts, resize/overlay logic
```

## Customization
- Colors: edit CSS variables in `:root` and `.dark` within `styles.css`
- Branding: update the title, sidebar brand, and header in `index.html`
- Charts: adjust datasets and options in `script.js` (`createRevenueChart`, `createTrafficChart`)
- Skeletons: tweak shimmer styles in `styles.css` and visibility toggling in `script.js`

## Accessibility
- High-contrast dark/light themes
- Large tap targets on mobile
- Reduced motion can be supported by honoring `prefers-reduced-motion` (optional enhancement)

## Contributing
Pull requests are welcome for bug fixes and small improvements. For larger changes, please open an issue first to discuss what you’d like to change.

## License
MIT


