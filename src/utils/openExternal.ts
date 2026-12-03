import * as WebBrowser from 'expo-web-browser';

import type { Palette } from '@/theme/palettes';

/**
 * Opens an outside page (the donation merch page, social profiles, Terms of Use) in
 * the in-app browser sheet, tinted to the current scheme, so the attendee
 * returns to the portal with one swipe instead of being thrown to Safari.
 */
export function openExternal(url: string, c: Palette) {
  return WebBrowser.openBrowserAsync(url, {
    controlsColor: c.accentText,
    toolbarColor: c.bg,
    presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
  }).catch(() => {});
}
