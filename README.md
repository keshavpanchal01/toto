# Toto | Digital Health Self-Care Prototype

A browser-based adult self-care information prototype for India. It explores how structured symptom screening can guide users towards appropriate next steps.

## Technical approach

- Multi-symptom questionnaire with duration and contextual safety checks.
- Rule-based escalation for warning signs and contraindications.
- Evidence-linked medicine information and a structured ingredient/product catalogue.
- Responsive interface with theme switching.

**Stack:** React, TanStack Router, JavaScript, CSS, static web deployment.

## Project contribution and outcome

Built an interactive information workflow connecting symptom selection, safety questions, escalation rules and references. The repository contains the deployed front-end bundle, not the original editable source or a test suite. No clinical validation, diagnostic accuracy or patient outcomes are claimed.

## Repository

| Path | Purpose |
|---|---|
| `index.html` | Application entry point |
| `assets/` | Compiled application, styles, catalogue and reference content |
| `404.html` | Static hosting fallback |

## Run locally

From the repository directory, run `python -m http.server 8000` and open `http://localhost:8000`. This serves the existing static build; no build credentials or dependency installation are required.

**Scope:** Educational prototype only. It is not a validated clinical decision system or a substitute for professional medical advice.
