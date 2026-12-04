# Reliance Digital Store Operations Problem Statement

Reliance Digital is developing and maintaining an online shopping application that supports product browsing, inventory management, order processing, and customer services.

Multiple developers are working on the same application, and the development team needs to establish a consistent development environment for the Reliance Digital application.

## Business Requirement

The Engineering Manager wants every developer to follow the same:

- Coding conventions
- Security practices
- Testing standards
- Architectural guidelines

The goal is to provide consistent guidance while building, modifying, and maintaining the application so that future code changes remain aligned with the existing project.

## Identified Challenges

- New developers require significant time to understand the application's development standards.
- Security practices for handling customer information are inconsistent.
- Testing practices vary across modules.
- Some developers are not following the existing project architecture.
- API error handling is inconsistent.
- Developers are following different coding practices.

## Expected Outcome

Establish a standardized development environment that:

- Identifies the technologies and development conventions used by the project.
- Explains and preserves the existing application architecture.
- Ensures secure handling of customer information and future customer/order features.
- Requires consistent, repeatable testing.
- Defines consistent API validation and error-handling behavior.
- Provides clear guidance for future product browsing and inventory changes.
- Allows new developers to become productive more quickly.
- Establishes common development standards across the entire project.

## Required Practices

- Keep HTTP routing and Pydantic models in the backend API layer.
- Keep reusable product and inventory rules in the backend service layer.
- Keep frontend HTTP calls in the API adapter rather than component functions.
- Validate API inputs and response shapes through FastAPI and Pydantic.
- Return clear, consistent HTTP errors for expected failure cases.
- Do not expose secrets, stack traces, internal implementation details, or sensitive customer data.
- Require server-side authorization and ownership checks for protected customer and order operations.
- Test API behavior with pytest and FastAPI `TestClient`.
- Build and validate frontend changes with the configured Vite commands.
- Add focused regression coverage when behavior or inventory rules change.

The repository-level guidance is maintained in [copilot-instructions.md](./copilot-instructions.md).
