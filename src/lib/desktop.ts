// Keep this in sync with --taskbar-height in the desktop stylesheet.
export const TASKBAR_HEIGHT = 40
export function desktopHeight() { return window.innerHeight - TASKBAR_HEIGHT }
