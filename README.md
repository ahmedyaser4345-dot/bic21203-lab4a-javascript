# BIC21203 Web Development — Lab 4a: Client-Side Scripting (JavaScript)

**Name:** AHMED YASIR MOHAMMED MOHAMMED  
**Matric No:** AI250014  
**Course:** BIC21203 Web Development — Semester 1, 2026/2027  
**Repository:** https://github.com/ahmedyaser4345-dot/bic21203-lab4a-javascript

---

## Overview

This repository contains the three JavaScript exercises for Lab 4a:

| Folder | Question | What it does | Key JavaScript concepts |
|---|---|---|---|
| `q1/` | Q1 — Interactive Text Changer | Clicking **Change Message** replaces “Welcome to my website!” with “Hello there!” | `getElementById()`, `textContent`, `addEventListener("click", ...)` |
| `q2/` | Q2 — Smart Number Validator | Reads a number and shows whether it is lower than, equal to, or higher than 10; rejects empty/invalid input | `const`, `trim()`, `Number()`, `Number.isFinite()`, `if...else if...else`, `textContent` |
| `q3/` | Q3 — Dynamic Number Generator | Clicking **Generate** creates an ordered list of five items; clicking again replaces the list without duplicates | `for` loop, `document.createElement()`, `appendChild()`, DOM clearing |

All pages use external `script.js` files loaded with `defer`. User-facing output is written with `textContent` (never `innerHTML`), so any text a user types is treated as plain text and cannot be interpreted as HTML.

---

## Repository structure

```
bic21203-lab4a-javascript/
├── README.md
├── q1/
│   ├── index.html
│   └── script.js
├── q2/
│   ├── index.html
│   └── script.js
├── q3/
│   ├── index.html
│   └── script.js
└── screenshots/
    ├── q1_before.png
    ├── q1_after.png
    ├── q2_5.png  ·  q2_10.png  ·  q2_15.png  ·  q2_10.5.png  ·  q2_abc.png  ·  q2_empty.png
    └── q3_after_double_click.png
```

---

## How to run

No build tools or external libraries are needed — any current desktop browser works.

### Option A — local HTTP server (recommended)

From the repository root:

```bash
# Python 3
python -m http.server 8000
```

Then open:

- Q1: <http://localhost:8000/q1/>
- Q2: <http://localhost:8000/q2/>
- Q3: <http://localhost:8000/q3/>

> VS Code users can also use the **Live Server** extension and “Open with Live Server” on each `index.html`.

### Option B — open the files directly

Because Lab 4a does not use `fetch()`, each `index.html` can also be opened directly in the browser. Using a local server is still recommended.

---

## Test evidence

### Q1 — Interactive Text Changer

On page load the paragraph displays the original message. After clicking **Change Message**, it displays “Hello there!”.

| Before click | After click |
|---|---|
| ![Q1 before](screenshots/q1_before.png) | ![Q1 after](screenshots/q1_after.png) |

### Q2 — Smart Number Validator

| Input | Displayed message |
|---|---|
| `5` | The number is lower than 10 |
| `10` | The number is equal to 10 |
| `15` | The number is higher than 10 |
| `10.5` | The number is higher than 10 (decimal numbers are valid) |
| `abc` | Please enter a valid number! |
| empty / spaces only | Please enter a valid number! |

![Q2 input 5](screenshots/q2_5.png)
![Q2 input abc](screenshots/q2_abc.png)

### Q3 — Dynamic Number Generator

The **Generate** button was clicked twice in a row; the list still contains exactly five items (no duplicates).

![Q3 after two clicks](screenshots/q3_after_double_click.png)

---

## Notes on design choices

- **Event handling:** `addEventListener()` is used instead of inline `onclick` attributes, keeping HTML and behaviour separate.
- **Safe output:** `textContent` is used for all messages so user input cannot inject HTML.
- **Validation:** whitespace-only input is rejected before conversion; `Number()` plus `Number.isFinite()` rejects non-numeric strings such as `abc` while accepting decimals such as `10.5`.
- **Repeat clicks:** Q3 removes all existing children of `#numberList` before running the `for` loop, so the list never duplicates.
- **Accessibility:** Q2’s result paragraph has `role="status"` and `aria-live="polite"`, and every control has a descriptive label or button text.
