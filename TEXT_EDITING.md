# Edit the website text yourself

In VS Code, press Ctrl+P, type `src/data/content.ts`, then press Enter.
This is the main file for your website copy. Save changes, then refresh the browser. No AI request is needed.

## Where each text lives

| What you want to change | Property in src/data/content.ts |
| --- | --- |
| Site/tab name and your displayed name | site |
| My Computer intro and Start menu labels | desktop |
| Icon captions, app titles, status lines and icon filenames | sections |
| About Me greeting and introduction | about |
| Project introduction and project entries | projects |
| Resume preview and PDF path | resume |
| Mailbox folder labels and experience entries | experience |
| Personal collection heading, music and interests | personal |
| Default Welcome.txt text and Help message | welcome |

`src/data/sections.ts` defines stable app IDs and order. Change content.ts for the labels rather than renaming IDs.

## Simple text edits

Change the words inside quotation marks. Keep property names, commas, brackets, and quotation marks intact.
For a sentence with an apostrophe, use double quotation marks, for example:

```ts
greeting: "I'm Parthiban. Welcome to my desktop.",
```

Paragraph lists look like this:

```ts
paragraphs: [
  "Your first paragraph.",
  "Your second paragraph.",
],
```

Welcome.txt uses backticks so you can type normal line breaks directly into its default text. Editing the on-screen Notepad changes only that browser session; update welcome.text here to change the default for visitors. Refresh after editing the default.

## Add a project

Replace the empty projects.entries list with objects like this (replace every example value with your own facts):

```ts
entries: [{
  name: "Project title",
  summary: "What you built and what you learned.",
  type: "Web app",
  status: "In progress",
  url: "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
}],
```

The url field is optional. Set `url: ""` or remove the url line to show the project title without a link. Add another object separated by a comma for the next project. Update or remove the coming-soon intro when appropriate.

Keep the `as ProjectEntry[]` and `as ExperienceMessage[]` suffixes so TypeScript can check the fields in each array.

## Update the resume

Update both the Word preview and the downloadable PDF whenever your resume changes. They are separate and do not sync automatically.

1. In `src/data/content.ts`, edit `content.resume.heading` for your name and `paragraphs` for contact information. Each entry in `blocks` can include a section `heading`, a `title`, a `subtitle`, and an `items` list of bullet points. Omit the heading for another entry in the same section.
2. Replace `public/resume/Parthiban_Nagesh_Resume.pdf`. If you rename or move it, change `content.resume.pdfPath` to match the path relative to `public/`, without a leading slash. Both download links use this path and Vite's base URL.

Open Resume and compare the preview with the PDF from **Download resume (PDF)** in the toolbar or File menu.

## Add experience to the mailbox

URLs beginning with `https://` or `http://` in message body text automatically become clickable links that open in a new tab.

Replace the coming-soon item in experience.messages. One message represents one role or experience:

```ts
messages: [{
  id: "unique-role-id",
  folder: "inbox",
  from: "Company or organization",
  subject: "Role title",
  date: "Your dates",
  body: [
    "Your responsibilities.",
    "An accurate result or something you learned.",
  ],
}],
```

Keep every id unique across all folders, for example "cams-network-engineer-2026" and "cams-cybersecurity-2025". Duplicate IDs can select the wrong message and leave duplicate rows when switching folders. More entries automatically appear as selectable messages. These are portfolio entries; this app does not send or receive real email.

Add folders under `content.experience.folders`. Each key identifies a folder and its value is the displayed label. For example, `organization: 'Social'` creates a Social folder automatically. Assign messages to it with `folder: 'organization'`. Use the key exactly, including capitalization, rather than the displayed label. Folders appear in the order listed and show a message count, including zero for empty folders.

## Icons, wallpaper and Windows controls

The About Me LinkedIn link is editable under `content.about.linkedin`. Change `label` for its visible text and `url` for your profile address. It opens in a new tab.

DOOM starts loading when its icon opens the app and renders directly on a canvas inside the window. Edit `content.doom` for controls, loading/error text, source credit, and engine URL. Its launcher labels and icon are under `content.sections.doom`. Restart game starts a fresh session. Minimizing pauses the game and preserves its state. Closing the app ends the session. This port has no sound. The canvas scales to the window while keeping its proportions. The engine loads from diekmann's external GitHub Pages host. Open in new tab links to the original hosted page if the game cannot load. No DOOM engine or WAD files are bundled in this repository.

- About Me portrait uses `public/images/parth-portrait.jpg`, the original high-resolution photo. Replace this file to change the image, or edit `content.about.portrait.src` and `alt` for its public path and accessible description. The frame and display size are styled by `.profile-portrait` in `src/App.css`.

Personal links live in `content.personal.categories`. An optional `link` object contains `title` (the visible link text) and `url` (the address opened in a new tab). Reading links to the book club Google Doc. Music has no external link. The document must allow visitors to view it through its sharing settings.

- Selected icon files live in public/icons/win95. Set a section's icon filename under content.sections.
- Browser favicon is configured separately in index.html and currently uses portfolio-mark.svg. Its initial tab-title fallback is there too; content.site.title controls the running site's title.
- Desktop wallpaper: public/backgrounds/desktop-teal.webp.
- Standard Windows UI wording (Close, Bold, File, etc.) is in its component: WindowTitleBar.tsx, WordDocument.tsx, NotepadWindow.tsx, Taskbar.tsx. The main website copy is in content.ts.
- Legacy books.ts was removed. All portfolio text belongs in content.ts.

Run `npm.cmd run build` and `npm.cmd run lint` after edits. If a missing quote or comma causes an error, VS Code and the terminal will point to its line.

