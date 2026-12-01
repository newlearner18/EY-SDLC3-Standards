# 1. Discovery and planning

## Objective

Agree on a measurable customer or business outcome, bounded scope, risks, and acceptance evidence before implementation.

## Required work

- Identify product owner, engineering owner, affected users, systems, and stakeholders.
- Record user stories or requirements with unique IDs, rationale, priority, acceptance criteria, and explicit out-of-scope items.
- Identify data sensitivity, privacy implications, availability needs, external dependencies, and operational ownership.
- Estimate delivery and migration risks; classify the change as standard, significant, or security-sensitive.
- Link each requirement to design decisions, tests, and release evidence using `templates/traceability-matrix.md`.

## Exit gate

Work is ready for design when scope and acceptance are reviewable, dependencies and risks are recorded, and ownership is clear. Security-sensitive, customer-data, payment, authentication, order, and persistence work requires early security/privacy review.

## Reliance-specific context

The current app supports product listing, ID lookup, name search, and low-stock listing. New order, customer, payment, stock mutation, or database capabilities materially expand scope and must not be inferred from existing read-only endpoints.
