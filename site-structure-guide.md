# Static Website Scaffold & Build Guide

This document outlines the project structure and build process for this static website. It serves as a guide for using this codebase as a scaffold for future projects.

## Core Technologies

- **Node.js & npm:** Used for managing development dependencies (`package.json`).
- **Gulp (`gulpfile.js`):** The task runner responsible for the build pipeline (compiling HTML with includes, concatenating/minifying CSS and JS, copying assets, and running a local development server).
- **Browser-Sync:** Provides a local development server (`http://localhost:3000`) and automatically refreshes the browser when your source files change.

## Folder Structure

```text
/ (Project Root)
├── src/                # Source files for development
│   ├── index.html      # Main HTML source file
│   ├── css/            # Individual CSS source files (e.g., style.css)
│   ├── js/             # JavaScript source files (e.g., main.js)
│   ├── assets/         # Static assets like images, fonts, etc.
│   └── partials/       # Reusable HTML snippets (e.g., footer.html, header.html)
│
├── css/                # (Compiled) The final output directory for CSS
│   └── app.css         # The concatenated CSS file
│
├── js/                 # (Compiled) The final output directory for JS
│   └── app.min.js      # The concatenated and minified JS file
│
├── assets/             # (Compiled) Copied static assets for production
├── index.html          # (Compiled) Final HTML file generated from src/index.html
│
├── node_modules/       # Installed NPM dependencies (ignored in git)
├── package.json        # NPM dependencies and scripts
└── gulpfile.js         # Gulp configuration and build tasks
```

## The Build Process (`gulpfile.js`)

The automation workflow handles several tasks perfectly suited for a static site component structure:

### 1. HTML Compilation (`gulp fileinclude`)
- **Source:** HTML files in `src/` (e.g., `src/index.html`). Note: `src/partials/` is ignored by the direct pipe but used to hold partials.
- **Process:** It looks for the special syntax `@@include('./partials/filename.html')` and statically injects the content of that partial. 
- **Output:** Compiled HTML is placed directly in the **Root Directory** (`./`).

### 2. CSS Pipeline (`gulp css`)
- **Source:** CSS files listed in the `gulpfile.js` from `src/css/` (e.g., `src/css/style.css`).
- **Process:** Concatenates all specified CSS files into a single bundle and minifies it using `clean-css` (optimising for production).
- **Output:** `./css/app.css`

### 3. JavaScript Pipeline (`gulp javascript`)
- **Source:** JS files listed in the `gulpfile.js` from `src/js/` (e.g., `src/js/main.js`).
- **Process:** Concatenates all these files into a single script and minifies it using `terser`.
- **Output:** `./js/app.min.js`

### 4. Assets Pipeline (`gulp assets`)
- **Source:** All files within `src/assets/**/*`.
- **Process:** Copies the files exactly as they are directly to the production `assets/` directory.
- **Output:** `./assets/`

## How to Develop and Build

To start developing or building a new site using this scaffold, use the scripts defined in `package.json`:

### 1. Install Dependencies
Make sure you have Node.js installed, then run the following command in your terminal to install packages:
```bash
npm install
```

### 2. Start the Development Server
This command builds the site first and then starts `browser-sync`. It will continuously watch for changes in your HTML, CSS, JS, and Asset files and automatically refresh your browser.
```bash
npm start
# Under the hood, this runs the default `gulp` task.
```

### 3. Build Without Serving
If you just want to compile the final files into the root, `css/`, `js/`, and `assets/` directories without starting a server:
```bash
npm run build
# Under the hood, this runs `gulp build`.
```

## Using this Codebase for a New Project

If you want to create a similar static site:
1. Copy `package.json` and `gulpfile.js` to your new project folder.
2. Replicate the source directory structure (`src/css/`, `src/js/`, `src/partials/`, `src/assets/`).
3. Run `npm install` inside the new project to get the dependencies.
4. Modify the file arrays inside `gulpfile.js` (`gulp css` and `gulp javascript` tasks) to reflect any new files or vendor libraries you decide to add.
5. Use `@@include('./partials/your-partial.html')` in your `src/*.html` files to keep your HTML clean and modular.
6. Run `npm start` and begin building!
