# Prem Pro Calculator

## Current State
New project with empty backend and no frontend UI.

## Requested Changes (Diff)

### Add
- Apple-style calculator UI (matching iOS calculator feature set)
- Full arithmetic: +, -, ×, ÷
- Special functions: percentage (%), plus/minus toggle (+/-), decimal point
- AC (All Clear) button
- Responsive, single-page layout with no login
- No history saving — calculations are session-only and not persisted

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Backend: minimal actor with no persistent state (all calculation logic lives in frontend)
2. Frontend: Apple iOS-inspired calculator with dark theme, large display, proper button grid
   - Display area: shows current input and expression
   - Button grid: AC, +/-, %, ÷, 7-9, ×, 4-6, -, 1-3, +, 0, ., =
   - Orange operator keys, dark number keys, light AC/+/-/% keys
   - No login, no history panel, no persistence
