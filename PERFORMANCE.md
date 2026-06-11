# Performance Report

## Optimization Techniques

### Standalone Components

Used standalone components to reduce bundle size.

### Lazy Loading

Admin and Shop modules are lazy loaded through route configuration.

### RxJS

Used BehaviorSubject for shared state management.

### Angular Signals

Used Signals in AuthService for authentication state.

### Local Storage

Cart persistence implemented using LocalStorage to reduce API dependency.

## Performance Improvements

- Reduced unnecessary re-renders
- Used lazy loading for routes
- Shared services for state management
- Client-side filtering and sorting

## Lighthouse Notes

Application optimized for:

- Accessibility
- Performance
- Best Practices
- SEO
