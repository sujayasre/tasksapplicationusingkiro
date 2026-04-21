# Backend Standards

## Project Structure

- Organize code by feature or domain (e.g., `routes/`, `controllers/`, `services/`, `models/`)
- Separate route definitions from business logic — routes call controllers, controllers call services
- Keep `server.js` or `app.js` minimal; delegate configuration to dedicated modules
- Use a `config/` directory for environment-specific settings
- Use a `middleware/` directory for reusable Express middleware

## Async Operations

- Use `async/await` for all asynchronous operations
- Always wrap async route handlers in `try-catch` blocks
- Use a centralized async error wrapper to avoid repetitive try-catch in every route
- Avoid mixing callbacks and Promises; convert callback-based APIs to Promises with `util.promisify`
- Handle Promise rejections — never leave a Promise unhandled

## Response Format

- Return a consistent response format across all endpoints:
  ```json
  { "success": true, "data": any }
  { "success": false, "error": "string" }
  ```
- Include pagination metadata for list endpoints: `{ success, data, total, page, limit }`
- Never expose internal error details or stack traces in production responses

## RESTful API Design

- Use nouns for resource endpoints (`/users`, `/orders`), not verbs (`/getUsers`)
- Use appropriate HTTP methods: `GET` (read), `POST` (create), `PUT` (full update), `PATCH` (partial update), `DELETE` (remove)
- Use appropriate HTTP status codes:
  - `200` — Success
  - `201` — Resource created
  - `204` — Success with no content (delete)
  - `400` — Bad request / validation error
  - `401` — Unauthorized
  - `403` — Forbidden
  - `404` — Resource not found
  - `409` — Conflict (duplicate resource)
  - `500` — Internal server error
- Use plural nouns for collection endpoints (`/users` not `/user`)
- Nest related resources logically (`/users/:id/orders`)
- Support filtering, sorting, and pagination via query parameters

## Input Validation

- Validate all incoming request data (body, params, query) before processing
- Use a validation library (e.g., Joi, Zod, express-validator) for schema-based validation
- Return `400` with clear error messages for invalid inputs
- Sanitize inputs to prevent injection attacks
- Set reasonable limits on request body size using `express.json({ limit: '10kb' })`

## Error Handling

- Implement a centralized error-handling middleware as the last middleware in the stack
- Create custom error classes for different error types (ValidationError, NotFoundError, AuthError)
- Log errors with context (request method, path, user, timestamp)
- Return user-friendly error messages; log detailed errors server-side
- Handle uncaught exceptions and unhandled rejections gracefully with process-level handlers

## Middleware

- Use middleware for cross-cutting concerns: authentication, logging, rate limiting, CORS
- Apply middleware in the correct order: security → parsing → auth → routes → error handling
- Keep middleware functions focused on a single responsibility
- Use `express.json()` for JSON body parsing
- Set appropriate CORS policies; avoid wildcard (`*`) origins in production

## Security

- Store secrets and credentials in environment variables, never in source code
- Use `helmet` middleware to set secure HTTP headers
- Implement rate limiting to prevent abuse and brute-force attacks
- Validate and sanitize all user inputs to prevent SQL injection and XSS
- Use parameterized queries for database operations
- Enable HTTPS in production; redirect HTTP to HTTPS
- Implement proper authentication (JWT, session-based) and authorization checks on protected routes

## Logging

- Use a structured logging library (e.g., Winston, Pino) instead of `console.log`
- Log at appropriate levels: `error`, `warn`, `info`, `debug`
- Include request context in logs (request ID, method, path, response time)
- Never log sensitive data (passwords, tokens, personal information)
- Use correlation IDs to trace requests across services

## Environment & Configuration

- Use environment variables for all environment-specific configuration
- Provide sensible defaults with fallbacks: `process.env.PORT || 3000`
- Use `.env` files for local development only; never commit them to version control
- Validate required environment variables at startup; fail fast if missing
- Maintain separate configurations for development, staging, and production

## Database

- Use an ORM or query builder for database interactions
- Always use parameterized queries to prevent injection
- Implement connection pooling for database connections
- Handle database errors gracefully with meaningful error messages
- Use migrations for schema changes; never modify production schemas manually
- Close database connections on application shutdown

## Performance

- Implement response caching where appropriate (in-memory, Redis)
- Use compression middleware (`compression`) for response payloads
- Paginate large data sets; never return unbounded query results
- Use connection pooling for databases and external services
- Set appropriate timeouts for external API calls and database queries
- Use streaming for large file uploads and downloads

## Code Quality

- Use `const` by default; use `let` only when reassignment is needed; never use `var`
- Keep route handlers thin — delegate logic to service layers
- Write descriptive function and variable names
- Remove dead code and unused dependencies before committing
- Add JSDoc comments for public functions and complex logic
- Use a linter (ESLint) and formatter (Prettier) with consistent configuration
