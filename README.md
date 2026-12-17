# Parth 95

A personal portfolio presented as a Windows 95 desktop. This replaces the earlier bookshelf direction.

## Edit your content

Open `src/data/content.ts` in VS Code to edit your website copy, section labels, default Notepad text, projects, education, experience mailbox entries and personal interests. See `TEXT_EDITING.md` for exact fields and copyable examples. Changes need no AI request.

## Setup (Windows / VS Code)

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL printed by Vite. Stop with Ctrl+C.

```powershell
npm.cmd run build
npm.cmd run lint
```

## Current experience

Single-click an icon (or use Enter/Space) to open a section. My Computer also lists the five sections. Journal is hidden for now.

Drag desktop icons to rearrange them. Dragging does not open an app; clicking after a drag still works. Alt + arrow keys move the focused icon (Shift for larger steps). Icons stay within the viewport and reset on refresh.

| Section | App style |
| --- | --- |
| About Me | Address Book profile card |
| Projects | Explorer folder |
| Education | Word 95 document |
| Experience | Microsoft Mail-style mailbox |
| Personal | Media collection |

Welcome.txt opens editable Notepad. Menus, search, word wrap, maximize/restore, drag, and resize work. Notes last until refresh. Minimize hides a window; its taskbar button restores it without losing content state.

Windows are nonmodal. Clicking or focusing a window brings it forward. Escape closes a section window; X closes any window. During pointer dragging, only a dotted outline moves; release places the window. Bottom-right grips resize windows. Focus a title bar or grip and use arrows (Shift for larger steps) for keyboard movement/resizing. Positions reset on reload.

The taskbar includes Start navigation, stable buttons for open apps, and a live clock in the visitor's local time. Click the active app's taskbar button to minimize it, or another button to switch/restore it. Window and icon bounds reserve space for the taskbar. Selected desktop and My Computer icons keep a navy label highlight.

Professional and academic content is explicitly marked as coming soon. No resume facts or metrics have been invented.

Education's Word view follows the supplied reference screenshots, with a gray workspace, white page, rulers, menu bar and formatting toolbar. Font family/size, bold/italic/underline, alignment, text zoom and ruler visibility affect the document view. File > Reset document view restores the defaults. This is a portfolio document view, not a full word processor.

## Architecture

- src/App.tsx: desktop shortcuts and open-window stacking order.
- src/data/content.ts: editable website copy, section labels and icons, project/education/experience data.
- src/data/sections.ts: stable app IDs and order, reading metadata from content.ts.
- src/components/DesktopWindow.tsx: shared draggable/resizable application frame.
- src/components/SectionContent.tsx: each section's distinct app view.
- src/components/DesktopShortcut.tsx: independent icon positions and drag/click separation.
- src/components/WordDocument.tsx and src/styles/word.css: Word-style Education view and formatting controls.
- src/components/WindowTitleBar.tsx: shared icons and window controls.
- src/components/NotepadWindow.tsx: editable welcome note and functional menus.
- src/components/Taskbar.tsx: Start menu, app task buttons and live local clock.
- src/components/ExperienceMail.tsx: folder/message list and experience reading pane.
- src/components/WindowDragOutline.tsx: viewport-level drag preview portal.
- src/hooks/useWindowDrag.ts: pointer capture, size/position state and bounds.
- src/App.css: desktop, frames and section styles.
- src/styles/notepad.css and scrollbars.css: Notepad and native scrollbar styling.

Unused book reader, book data, pagination helper and starter graphics were removed. Website text lives in src/data/content.ts.

## Assets

The tab is named Parth 95 and uses public/icons/win95/hpprui_223.png. Selected icon PNGs come from the user-provided Windows 95 ZIP; UI frame/control sprites come from RetroWindowsGUI.zip. Full archives stay in asset-archives, excluded from Git and deployment. Asset notes live alongside the selected files.

The chosen teal texture belongs at public/backgrounds/desktop-teal.webp. Until it is saved there, solid teal is used. Notepad was adapted to React from https://codepen.io/larsmagnus/pen/rKwYoX; attribution is retained in source/documentation, not in the Help menu. Help displays About Parthiban Nagesh.

Art stays provisional. Generate and compare individual replacement assets only when requested.

