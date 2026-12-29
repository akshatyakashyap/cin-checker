# CIN and LLPIN checker
Static site, no build step, no backend. Pasted data never leaves the browser.

## Architecture
| File | Job |
|---|---|
| `cin.js` | Pure parser: code tables, validation, list handling. No DOM. |
| `app.js` | UI: input, cards, filters, CSV. Renders 100 cards per step. |
| `index.html`, `style.css` | Structure and design tokens (light and dark). |
| `test.js` | Parser tests: `node test.js` |

## Format
CIN: `L|U` + 5 digit industry + 2 letter state + 4 digit year + 3 letter type + 6 digit number.
LLPIN: `AAA-1234`.

## Decisions
- “Valid” means well formed, not that the entity exists (that needs MCA data).
- Listed plus private type is a warning, not an error.
- LLPINs hold no state or year, so the page says so instead of guessing.
- Old and new state codes are both accepted (OR/OD, UR/UK, CT/CG, TG/TS).
- O/0 and I/1 mix ups get a one click fix, only if the fix is valid.

## Deploy
Drag this folder onto https://app.netlify.com/drop, or push it to a repo and enable GitHub Pages.
