/** Socks only runs on Windows, so every other device gets the link to send along instead of the installer. */
export const isWindows = () => /Windows/i.test(navigator.userAgent)
