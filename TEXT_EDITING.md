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
| Word document title, introduction and education entries | education |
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

The url field is optional. Add another object separated by a comma for the next project. Update or remove the coming-soon intro when appropriate.

Keep the `as ProjectEntry[]` suffix that is already after the array in content.ts. Likewise, keep `as EducationEntry[]` and `as ExperienceMessage[]` after their respective arrays; these tell TypeScript what fields are allowed.

## Update the resume

Update both the Word preview and the downloadable PDF whenever your resume changes. They are separate and do not sync automatically.

1. In `src/data/content.ts`, edit `content.resume.heading` for your name and `paragraphs` for contact information. Each entry in `blocks` can include a section `heading`, a `title`, a `subtitle`, and an `items` list of bullet points. Omit the heading for another entry in the same section.
2. Replace `public/resume/Parthiban_Nagesh_Resume.pdf`. If you rename or move it, change `content.resume.pdfPath` to match the path relative to `public/`, without a leading slash. Both download links use this path and Vite's base URL.

Open Resume and compare the preview with the PDF from **Download resume (PDF)** in the toolbar or File menu.

## Add education

Fill education.entries:

```ts
entries: [{
  school: "School name",
  qualification: "Degree or program",
  dates: "Your dates",
  details: ["Relevant coursework or an accurate detail."],
}],
```

Update education.paragraphs to remove the coming-soon sentence once real details are present.

## Add experience to the mailbox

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

Keep every id unique. folder must be either "inbox" or "archive". More entries automatically appear as selectable messages. These are portfolio entries; this app does not send or receive real email.

## Icons, wallpaper and Windows controls

- Selected icon files live in public/icons/win95. Set a section's icon filename under content.sections.
- Browser favicon is configured separately in index.html and currently uses hpprui_223.png. Its initial tab-title fallback is there too; content.site.title controls the running site's title.
- Desktop wallpaper: public/backgrounds/desktop-teal.webp.
- Standard Windows UI wording (Close, Bold, File, etc.) is in its component: WindowTitleBar.tsx, WordDocument.tsx, NotepadWindow.tsx, Taskbar.tsx. The main website copy is in content.ts.
- Legacy books.ts was removed. All portfolio text belongs in content.ts.

Run `npm.cmd run build` and `npm.cmd run lint` after edits. If a missing quote or comma causes an error, VS Code and the terminal will point to its line.

