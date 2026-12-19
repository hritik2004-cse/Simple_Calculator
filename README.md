# Calculator

<div align="center">

**A clean, responsive calculator for the web**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

Calculator is a lightweight browser application built with HTML, CSS, JavaScript, and TypeScript. It supports mouse and keyboard input, includes a persistent calculation history, and adapts to phones, tablets, laptops, and desktops.

## Features

- **Basic calculations** - Addition, subtraction, multiplication, division, and modulo
- **Keyboard support** - Use number keys and arithmetic operators without the on-screen keypad
- **Calculation history** - Open a slide-out sidebar to review previous results
- **Persistent storage** - History remains available after refreshing or closing the browser
- **Editing controls** - Clear the expression or delete the final character
- **Responsive interface** - Optimized for mobile, tablet, laptop, and large screens
- **No build step required** - Run the HTML directly or serve it with any static server

## Demo

<div align="center">
  <img src="./assets/preview.png" alt="Calculator application preview" width="800">
</div>

Open `index.htm` in a browser to start using the calculator.

## Getting Started

### Prerequisites

- A modern web browser
- [Node.js](https://nodejs.org/) and npm for TypeScript compilation

### Option 1: Open directly

Download or clone the repository, enter the project directory, and open `index.htm`.

> The CDN-hosted Tailwind and Font Awesome resources require an internet connection.

### Option 2: Run with a local server

From the project directory, run:

```bash
npx serve .
```

Then visit the local URL shown in your terminal, usually `http://localhost:3000`.

## Usage

Enter an expression with the on-screen keypad or your keyboard, then press **`=`** or **`Enter`** to calculate.

### Calculator Keys

| Control | Button | Keyboard |
| --- | --- | --- |
| Numbers | `0-9` | `0-9` |
| Addition | `+` | `+` |
| Subtraction | `-` | `-` |
| Multiplication | `*` | `*` |
| Division | `/` | `/` |
| Modulo | `%` | `%` |
| Decimal | `.` | `.` |
| Calculate | `=` | `Enter` or `=` |
| Delete | `DEL` | `Backspace` |
| Clear | `AC` | `Escape` |

Calculation history opens through the clock button. Use the close button or trash button to close the sidebar or remove the saved history.

## TypeScript Development

The application logic lives in `script.ts`, while keyboard bindings are implemented in `keyboard.ts`.

Compile both files:

```bash
npx tsc
```

This generates `script.js` and `keyboard.js`, which are loaded by `index.htm`.

For continuous compilation:

```bash
npx tsc --watch
```

## Project Structure

```text
Calculator/
├── index.htm       # Page structure and calculator interface
├── globals.css     # Custom styles and responsive breakpoints
├── script.ts       # TypeScript calculation and history logic
├── script.js       # Compiled calculator JavaScript
├── keyboard.ts     # TypeScript keyboard bindings
├── keyboard.js     # Compiled keyboard JavaScript
├── tsconfig.json   # TypeScript compiler configuration
├── package.json    # Project metadata and dependencies
└── README.md       # Project documentation
```

## Built With

- [HTML5](https://developer.mozilla.org/docs/Web/HTML)
- [CSS3](https://developer.mozilla.org/docs/Web/CSS)
- [Tailwind CSS Browser](https://tailwindcss.com/docs/installation/play-cdn)
- [Font Awesome](https://fontawesome.com/)
- [JavaScript](https://developer.mozilla.org/docs/Web/JavaScript)
- [TypeScript](https://www.typescriptlang.org/)
- [Web Storage API](https://developer.mozilla.org/docs/Web/API/Web_Storage_API)

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/calculator-improvement
   ```
3. Make your changes and compile TypeScript.
4. Commit and push the branch.
5. Open a pull request.
