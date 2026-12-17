# Window UI sprites

Selected PNGs from the user-provided RetroWindowsGUI.zip. Full source archive is kept locally in asset-archives/RetroWindowsGUI.zip, outside public and ignored by Git.

Used in src/App.css:
- Window_Base.png: resizable window frame.
- Windows_Button.png: normal close and navigation buttons.
- Windows_Button_Pressed.png: pressed buttons.
- Windows_Inner_Frame.png: inset reader panel.
- Windows_Icons.png: real close/minimize/maximize glyphs and native scrollbar arrow buttons.
- Windows_SideBar_Underside.png: repeating scrollbar track texture.

Archive audit:
- RetroWindowsGUI.zip: inspected all 29 entries. Reused window/button/inset sprites and the scrollbar track/icon atlas. The pointed slider handle was unsuitable for a rectangular scrollbar thumb, so thumbs reuse the raised button sprite. Progress, radio, toggle, divider, and Unity demo assets remain archived because no current control needs them.
- win95-icons.zip: inspected 2,958 entries; selected Notepad and help-book PNGs in public/icons/win95 in addition to cabinet/document icons. Unused icon sizes/formats stay zipped.

Scrollbars remain native and functional. Chromium/Edge use sprite tracks and arrow buttons; Firefox receives a palette fallback. Notepad includes real scrollable text rather than fake disabled scrollbar controls.

CSS border-image uses a two-pixel source slice so corners stay sharp while the middle stretches. Keep the source PNGs at their original resolution.

The archive did not include a separate license or author attribution. Preserve the original download's attribution/license details here when provided; no license is inferred from possession of the ZIP.

