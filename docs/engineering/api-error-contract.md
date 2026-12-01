# API validation and error contract

## Principles

- Use typed FastAPI parameters and Pydantic models for boundary validation.
- Use `HTTPException` for expected domain/HTTP failures with a stable status and safe, actionable detail.
- Keep validation failures distinct from missing resources and unexpected server faults.
- Never return stack traces, SQL/provider messages, internal paths, secrets, or raw exception text.
- Log unexpected errors through approved structured logging without sensitive values; attach a correlation/request ID if the app adopts request tracing.

## Current contract

- `GET /api/products/{product_id}` returns 404 with `{"detail": "Product not found"}` for missing products.
- Invalid FastAPI parameter constraints use FastAPI's standard 422 validation response.
- There is no custom global error envelope or exception handler in the starter.

## Changes to error behavior

Before introducing a shared envelope or changing status codes, define compatibility/versioning expectations and update the route tests, API documentation, frontend adapter, and error UI together. Test status, response shape, and that sensitive details are absent.

## Required tests

For affected endpoints, cover valid input, malformed/out-of-range input, absent resource, business-rule failure, and unexpected error handling where practical. Assert the public payload, not only the status.
