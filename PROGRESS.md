# Progress

## Experience message links (December 18, 2026)

- Made URLs in experience message bodies clickable, including the Social folder's KANM playlist. Links open in a new tab and long URLs wrap within the reader.

## Personal links (December 18, 2026)

- Removed the KANM link and embed from Personal and changed the book club document to a hyperlink that opens in a new tab.
- Replaced category embed settings with optional link settings and removed unused iframe styles.

## DOOM game-only window (December 18, 2026)

- Replaced the full-page iframe with a direct canvas using the requested port's hosted WebAssembly engine. The game starts loading immediately when its icon opens the app.
- Added Restart, loading/error feedback, keyboard and touch controls, and game scaling without distortion. Escape opens the game menu while the canvas has focus. Hidden/minimized windows pause and closing cancels the game loop and input handlers.
- Build and lint passed. An isolated test with the real engine verified startup, level rendering, menu input, movement, Escape capture, minimize/restore, cleanup, cancelled loading, and download errors. Browser interaction testing was limited by concurrent user input.

## About Me LinkedIn link (December 18, 2026)

- Added a LinkedIn profile link beside the About Me portrait using the profile URL from the resume. Its label and URL are editable under content.about.linkedin.

## DOOM desktop app (December 18, 2026)

- Added DOOM to the desktop, My Computer, and Start menu with a custom retro icon and the existing window controls.
- Embedded the user's requested diekmann/wasm-fizzbuzz hosted DOOM port, with explicit Launch/Stop controls, a standalone link, and source credit. Game files load from the external host after launch.
- Labels and URLs are editable under content.doom. This port is silent and includes its original diagnostics.
- Build and lint passed. Browser inspection showed the embedded port running and rendering. Full keyboard gameplay verification was interrupted by user activity in the browser.

## About Me portrait (December 18, 2026)

- Added the original high-resolution photo to the About Me address card, with a recessed Windows 95 frame and smaller display on narrow screens.
- Removed the low-resolution treatment and pixelated rendering following the request for the regular photo.
- Portrait path and alternative text are editable under content.about.portrait. Build and lint passed.

## Personal embeds (December 18, 2026)

- Added embedded views for the KANM Spinitron playlist under Music and the Google Docs book club list under Reading.
- Kept embed titles, source URLs, and direct links editable in content.personal.categories, with responsive frames and links to open each source separately.
- Build and lint passed. External page loading still depends on the source service and document sharing permissions.

## Editable experience folders (December 18, 2026)

- Mailbox folders now come from content.experience.folders, including the new Social folder.
- Matched the IEEE message folder to the organization key and documented adding folders and assigning messages.

## Portfolio icon (December 18, 2026)

- Browser tab and Start button use portfolio-mark.svg, a custom pixel P monogram with a beveled gray frame and navy background. This icon is separate from the section launchers and avoids the official Windows logo.

## Experience mailbox fix (December 18, 2026)

- Gave the two CAMS messages distinct IDs so each entry selects its own content and React can track rows correctly when switching folders.
- Clarified the unique message ID requirement in TEXT_EDITING.md.

## Resume (December 17, 2026)

- Added Resume to the desktop, My Computer, and Start using the existing Word icon and window controls.
- Removed the standalone Education app. Education now appears within Resume. Resume includes an editable preview and PDF downloads in the toolbar and File menu.
- Added the original PDF under `public/resume/` and documented both update steps in `TEXT_EDITING.md`.
- Build and lint passed. The source, public, and built PDFs have matching SHA-256 hashes.

## Current milestone

The user pivoted from a bookshelf to a Windows 95 desktop portfolio named Parth 95.

## Completed

- Desktop shortcuts and My Computer launcher for About Me, Projects, Experience, Personal, and Resume. Journal removed for now.
- Distinct app views with honest coming-soon content: Address Book, Explorer, Word 95, Microsoft Mail, and media collection.
- Outline-only window dragging commits on release; preview portal stays above all windows and is removed on release/cancel.
- Windows 95 taskbar with Start menu, live local clock, stable task-button order and minimize/restore preserving view state.
- Navy icon selection persists across focus changes. Taskbar space is reserved in movement/resize bounds.
- Experience mailbox uses selectable entries, Inbox/Archive folders, and a reading pane; it does not send actual email.
- Website copy is centralized in src/data/content.ts, with TEXT_EDITING.md examples for independent editing.
- DesktopShortcut supports pointer/touch dragging, viewport bounds, a six-pixel drag threshold, click suppression after dragging, and Alt + arrows for keyboard movement.
- Word-style Resume view follows supplied references with functional font, size, bold/italic/underline, alignment, ruler visibility, zoom, selection and reset controls.
- Shared DesktopWindow frame with stacking, close, Escape, minimize/maximize/restore, drag and resize.
- Title bars and grips support pointer capture, touch, and keyboard arrows; Shift moves/sizes faster.
- Single instance per section: reopening brings it forward.
- Welcome.txt preserves functional editable Notepad and Help text About Parthiban Nagesh.
- Classic resize corner uses Window_Header_Resizable.png from the provided GUI ZIP.
- Tab title Parth 95 and favicon hpprui_223.png.
- Selected Windows 95 icons and GUI scrollbar/frame/button sprites. Full ZIPs remain in ignored asset-archives.
- Browser checks: section launching, duplicate prevention, stacking, icon loading, window resizing, and close focus return.
- Latest browser checks: drag moved Education without opening it; keyboard movement and Enter launch worked; clicking the moved icon worked; Word formatting changed computed font/weight/size and reset correctly; Journal is absent. TypeScript/build/lint pass.
- New browser checks: Start opens Experience, folders switch, taskbar minimizes/restores Mail and Notepad, mailbox folder state survives minimizing, task-button order stays fixed, clock advances, selected icon remains highlighted, window drag commits within taskbar bounds and removes the outline after release. TypeScript/build/lint pass.

## Limitations / next steps

- Project, experience and personal content still need the user's actual details.
- Window/icon positions and window sizes reset on refresh; Notepad edits last only for the session.
- No backend or deployment yet.
- The teal wallpaper attachment could not transfer; save it at public/backgrounds/desktop-teal.webp. Solid teal currently works.
- Touch controls are implemented but not device-tested. Firefox uses a palette fallback for scrollbars.
- Removed 14 unused legacy book/starter assets and source files after reference checks. Source ZIPs remain archived.

## Architectural decisions

- src/data/content.ts owns editable copy and content arrays. sections.ts owns stable IDs/order. SectionContent supplies layouts. DesktopWindow owns reusable frame behavior.
- App tracks creation order separately from stacking order and minimized IDs. Taskbar button order is stable; highest visible window is active. Windows stay nonmodal.
- React and CSS with native buttons and pointer events; no window manager or animation dependency.
- User manages Git commits manually.
- Keep artwork provisional and refine one requested asset at a time.

