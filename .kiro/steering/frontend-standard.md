# Frontend Standards

## Project Structure

- Organize files by feature or domain, not by file type
- Keep components small and focused on a single responsibility
- Separate business logic from presentation logic
- Use an `assets/` directory for static files (images, fonts, icons)
- Use a `utils/` or `helpers/` directory for shared utility functions

## HTML

- Use semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Always include `lang` attribute on the `<html>` element
- Use `<button>` for actions and `<a>` for navigation, never the reverse
- Provide descriptive `alt` text for all images; use `alt=""` for decorative images
- Use heading levels (`h1`–`h6`) in logical order without skipping levels

## CSS & Styling

- Use a consistent naming convention (BEM, utility-first, or CSS Modules)
- Prefer relative units (`rem`, `em`, `%`) over fixed units (`px`) for sizing and spacing
- Use CSS custom properties (variables) for colors, spacing, and typography
- Design mobile-first, then layer on styles for larger breakpoints
- Avoid `!important`; fix specificity issues at the source
- Keep selectors shallow (max 3 levels of nesting)

## JavaScript

- Use `const` by default; use `let` only when reassignment is needed; never use `var`
- Use arrow functions for callbacks and anonymous functions
- Use template literals over string concatenation
- Use destructuring for objects and arrays where it improves readability
- Use optional chaining (`?.`) and nullish coalescing (`??`) to handle nullable values
- Avoid deeply nested callbacks; prefer async/await or Promise chaining
- Keep functions short and focused (aim for under 30 lines)

## API Integration

- Centralize API calls in a dedicated service or utility layer
- Always handle loading, success, and error states for async operations
- Use `try-catch` with `async/await` for API calls
- Expect and handle the backend response format: `{ success: boolean, data?: any, error?: string }`
- Display user-friendly error messages; log technical details to the console
- Implement request timeouts and retry logic for critical operations

## Accessibility (a11y)

- Ensure all interactive elements are keyboard accessible
- Use ARIA attributes only when native HTML semantics are insufficient
- Maintain a minimum color contrast ratio of 4.5:1 for normal text
- Provide visible focus indicators for all focusable elements
- Ensure forms have associated `<label>` elements or `aria-label` attributes
- Support screen readers by using `aria-live` regions for dynamic content updates

## State Management (React 19)

- Use `useActionState` for form state management with async actions
- Use `useFormStatus` to access form submission status in child components
- Use `useTransition` to manage pending states for async operations
- Separate concerns by using multiple `useEffect` hooks for different synchronization processes

## Data Fetching

- Use custom hooks to encapsulate data fetching logic
- Consider the `use` hook for sequential data fetching (future pattern)
- Implement proper cleanup in `useEffect` for subscriptions and connections

## Component Patterns

- Pass JSX as children instead of using factory functions for dynamic components
- Extract list item logic into separate components when using `useCallback`
- Use context with custom hooks to avoid prop drilling
- Keep components pure — avoid mutations of external variables during render

## Performance

- Lazy-load images and non-critical resources
- Minimize DOM size and avoid unnecessary re-renders
- Debounce or throttle high-frequency event handlers (scroll, resize, input)
- Use efficient selectors and avoid layout thrashing
- Cache API responses where appropriate to reduce redundant network requests
- Prefer CSS animations over JavaScript animations for smoother performance
- Use `<Profiler>` component to measure rendering performance

## Form Handling (React 19)

- Use Actions pattern with `useTransition` for automatic pending state management
- Leverage `useFormStatus` for submit button states
- Handle errors within transition callbacks
- Validate inputs on the client side before submitting to the server
- Provide inline validation feedback as the user types or on blur
- Show clear success or error messages after form submission
- Use appropriate input types (`email`, `tel`, `number`, `url`) for built-in browser validation

## Error Handling

- Implement a global error boundary or handler for uncaught exceptions
- Show meaningful, non-technical error messages to users
- Log errors with context (component name, action, timestamp) for debugging
- Provide recovery options (retry button, navigation link) when possible
- Never expose stack traces or internal details in the UI

## Security

- Sanitize all user-generated content before rendering to prevent XSS
- Never store sensitive data (tokens, passwords) in `localStorage`; prefer `httpOnly` cookies
- Use `Content-Security-Policy` headers to restrict resource loading
- Validate and encode URL parameters before use
- Avoid `innerHTML`; use `textContent` or safe DOM APIs instead

## Code Quality

- Ensure components are pure functions — same props should produce same output
- Local mutations within render are acceptable (e.g., creating and modifying local arrays)
- Use `<Profiler>` component to measure rendering performance
- Follow consistent response formats and error handling patterns
- Use a linter (ESLint) and formatter (Prettier) with consistent configuration
- Write descriptive variable and function names; avoid abbreviations
- Remove dead code, unused imports, and commented-out blocks before committing
- Add comments only to explain *why*, not *what*; the code should be self-documenting
- Keep third-party dependencies to a minimum and audit them regularly
