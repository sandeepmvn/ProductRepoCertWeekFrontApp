# Copilot Instructions for Product Listing App

## Architecture Overview

This is a React 18 product listing application with API integration and Bootstrap 5 styling. The app follows a **data transformation pattern** where minimal API responses (`id`, `name`, `price`) are enhanced client-side with UI-friendly properties.

### Key Components
- `ProductList` - Main container with search/filter/sort + API integration
- `ProductCard` - Individual product display with conditional rendering
- `App` - Layout wrapper with gradient background and glassmorphism styling

### Data Flow Pattern
```
API Response → Data Transformation → Enhanced Product Objects → UI Rendering
```

## Critical Development Patterns

### API Integration Pattern
The app expects a specific API contract at `https://localhost:7222/api/Products`:
```javascript
// Expected minimal API response
[{"id": 1, "name": "Laptop", "price": 999.99}]

// Gets enhanced in ProductList.js with:
{
  ...product,
  image: `https://picsum.photos/400/300?random=${product.id}`,
  category: 'General',
  rating: parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
  description: `High-quality ${product.name.toLowerCase()} for your needs`
}
```

### State Management Pattern
Uses React hooks with specific state structure in `ProductList.js`:
- `products` - Enhanced product data array
- `loading` - Boolean for spinner display
- `error` - String for error messages
- `searchTerm`, `selectedCategory`, `sortBy` - UI filter states

### Styling Conventions
- **Bootstrap 5 CDN** integration via `public/index.html`
- **Glassmorphism** via `.container-custom` class
- **Gradient backgrounds** using CSS linear-gradients
- **Hover animations** with `transform: translateY(-5px)`
- **Inter font family** for modern typography

## Development Workflow

### Essential Commands
```bash
npm start          # Webpack dev server on :3000
npm run build      # Production build
npm run dev        # Same as start but auto-opens browser
```

### Build System
- **Webpack 5** with custom config (not CRA)
- **Babel** for JSX/ES6 transformation
- **HtmlWebpackPlugin** for template injection
- Dev server configured for CORS and hot reload

### API Testing
```bash
# Test API endpoint directly
curl -k https://localhost:7222/api/Products
```

## Component Patterns

### Conditional Rendering in ProductCard
```javascript
{product.category && (
  <div className="position-absolute top-0 end-0 m-2">
    <span className="badge bg-primary">{product.category}</span>
  </div>
)}
```

### useMemo Dependencies
Always include `products` array in dependencies when deriving from it:
```javascript
const filteredProducts = useMemo(() => {
  // filter logic
}, [searchTerm, selectedCategory, sortBy, products]); // ← products required
```

### Error Handling Pattern
- Network errors caught and displayed with retry button
- Image load errors handled with fallback placeholder
- Console logging for debugging API responses

## File Organization
```
src/
├── components/     # React components (ProductList, ProductCard)
├── data/          # Static data (currently unused, API preferred)
├── App.js         # Main layout component
└── index.js       # React DOM entry point
```

## Integration Requirements
- API must support CORS from `http://localhost:3000`
- HTTPS localhost certificate for API endpoint
- Bootstrap 5 and Bootstrap Icons via CDN
- Picsum Photos for dynamic placeholder images

## Debugging Helpers
The app includes debug console logs and a debug button. Use browser DevTools Console to inspect:
- API response data
- Transformed product objects  
- Filter/search state changes