# Personal Library Portfolio

A personal website built as an interactive bookshelf. The final name is pending.

## Local setup (Windows / PowerShell)

Install Node.js LTS, which includes npm, and Git. Then from this folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL printed by Vite. Stop the server with Ctrl+C.

```powershell
npm.cmd run build
npm.cmd run lint
```

`npm.cmd` avoids PowerShell blocking the npm.ps1 wrapper.

## Where to look

- `src/App.tsx`: shelf markup, open/close state, reader.
- `src/data/books.ts`: reusable Book type and placeholder content.
- `src/App.css`: shelf and reader styles.
- `src/index.css`: global defaults.
- `DESIGN.md`: visual direction.
- `PROGRESS.md`: completed work, limitations, and next steps.

## First interaction

Click About Me, or focus it with Tab and press Enter/Space. The reader appears below the shelf. Close book hides it and restores focus to the book button.

This is the initial functional prototype. Page turning, animated extraction, and pixel artwork come later.
