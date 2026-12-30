// Store listings for the "Get the app" buttons. The launch state is all or
// nothing: the buttons and launch wording show only when BOTH links are valid,
// so a visitor never sees one working store and one dead one.
export type StoreLinks = { appStore: string; playStore: string };

const APP_STORE_HOST = "apps.apple.com";
const PLAY_STORE_HOST = "play.google.com";

function cleanStoreUrl(value: string | undefined, host: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.hostname !== host) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function getStoreLinks(appStore?: string, playStore?: string): StoreLinks | null {
  const apple = cleanStoreUrl(appStore, APP_STORE_HOST);
  const google = cleanStoreUrl(playStore, PLAY_STORE_HOST);
  return apple && google ? { appStore: apple, playStore: google } : null;
}

// Read at build/render time on the server, so changing either variable needs a redeploy.
export function readStoreLinks(): StoreLinks | null {
  return getStoreLinks(process.env.APP_STORE_URL, process.env.PLAY_STORE_URL);
}
