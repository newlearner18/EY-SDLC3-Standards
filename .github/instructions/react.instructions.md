---
name: React frontend conventions
description: Apply the Reliance Digital React and Vite frontend structure and user-facing behavior patterns.
applyTo: "frontend/src/**/*.{js,jsx}"
---

- Keep network calls and URL/query construction in `frontend/src/api.js`, not inline in components.
- Use React function components and hooks, ES modules, JSX, double-quoted strings, and semicolons to match the current source.
- Represent loading, error, empty, and success states. Expose error messages accessibly, currently with `role="alert"`.
- Prevent stale async requests or post-unmount state updates using an appropriate cancellation or mounted-guard pattern.
- Encode query values with `encodeURIComponent`; do not place secrets in browser-visible code or configuration.
- Format INR values with `toLocaleString("en-IN")`.
- Keep the UI aligned with the API response shape and status semantics; do not treat a failed request as an empty successful result.
- Run `npm run build` from `frontend`. Do not assume a frontend test runner or linter is configured.
