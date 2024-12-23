# Depollute.now Style Guide

## Layout Structure
- Use semantic HTML elements (`main`, `section`, `article`, `header`, `footer`)
- Each major section should have a unique ID
- Use consistent container padding: `p-4 sm:p-6 lg:p-8`
- Maintain consistent spacing between sections: `space-y-4 sm:space-y-6 lg:space-y-8`

## Typography
```css
/* Headings */
h1: text-3xl sm:text-4xl lg:text-5xl font-bold
h2: text-2xl sm:text-3xl lg:text-4xl font-semibold
h3: text-xl sm:text-2xl lg:text-3xl font-semibold
h4: text-lg sm:text-xl font-medium

/* Body Text */
body: text-base text-gray-900
small: text-sm text-gray-600
```

## Color Palette
```css
/* Primary Colors */
primary: from-red-600 via-red-500 to-purple-600
secondary: text-green-600 hover:text-green-700
accent: text-yellow-300

/* Background Colors */
bg-primary: bg-gray-900
bg-secondary: bg-black/20
bg-overlay: bg-black/10

/* Text Colors */
text-primary: text-white
text-secondary: text-gray-300
text-accent: text-yellow-300
```

## Components

### Buttons
```css
/* Primary Button */
.btn-primary {
  @apply block w-full text-center bg-green-600 hover:bg-green-700 
         text-white font-semibold px-4 py-2.5 rounded-md 
         transition-colors;
}

/* Secondary Button */
.btn-secondary {
  @apply block w-full text-center border-2 border-gray-300 
         hover:border-gray-400 text-gray-700 font-medium 
         px-4 py-2 rounded-md transition-colors;
}
```

### Cards
```css
/* Primary Card */
.card-primary {
  @apply bg-gradient-to-br from-red-600 via-red-500 to-purple-600 
         text-white p-3 rounded-lg text-center shadow-lg;
}

/* Secondary Card */
.card-secondary {
  @apply bg-black/20 backdrop-blur-sm rounded-md p-3 
         relative overflow-hidden;
}
```

### Animations
```css
/* Pulse Animation */
.animate-pulse-slow {
  @apply animate-pulse duration-2000;
}

/* Hover Transitions */
.hover-transform {
  @apply transition-transform hover:scale-105;
}
```

## Responsive Design
- Mobile First: Default styles for mobile
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
  - 2xl: 1536px

## Best Practices
1. **Semantic HTML**
   - Use proper HTML elements for their intended purpose
   - Include ARIA labels where necessary
   - Ensure proper heading hierarchy

2. **Responsive Design**
   - Test all components at different breakpoints
   - Ensure touch targets are at least 44px on mobile
   - Use relative units (rem) for typography

3. **Performance**
   - Lazy load images and heavy components
   - Use appropriate image formats and sizes
   - Minimize animation complexity

4. **Accessibility**
   - Maintain WCAG 2.1 AA compliance
   - Ensure sufficient color contrast
   - Support keyboard navigation
   - Include proper focus states

5. **Component Structure**
   - Use consistent ID naming: `{section-name}-{element-type}`
   - Group related elements with semantic containers
   - Include proper spacing utilities
   - Use consistent animation durations

## Implementation Example
```tsx
<section id="promo-section" className="space-y-4 p-4 sm:p-6 lg:p-8">
  <header className="text-center">
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
      Section Title
    </h2>
    <p className="mt-2 text-gray-600">
      Section description
    </p>
  </header>

  <div className="card-primary">
    {/* Card content */}
  </div>

  <button className="btn-primary">
    Call to Action
  </button>
</section>
```
