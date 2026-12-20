export type StoreName = "history" | "settings";

export interface Storage {
  read(name: StoreName): Promise<unknown>;
  write(name: StoreName, data: unknown): Promise<void>;
  /** Calls back when something outside this page (another tab) writes a store. */
  watch(name: StoreName, onChange: (data: unknown) => void): void;
}

declare global {
  interface Window {
    /** Set by the preload script in the desktop app; absent in a browser. */
    api?: Pick<Storage, "read" | "write">;
  }
}

const key = (name: StoreName) => "codingcards:" + name;

const parse = (text: string | null): unknown => {
  try {
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
};

const desktopStorage = (api: Pick<Storage, "read" | "write">): Storage => ({
  read: (name) => api.read(name),
  write: (name, data) => api.write(name, data),
  // The desktop app has one window, so nothing else writes.
  watch: () => {},
});

// A browser can block or fill up localStorage; the app still runs, progress just is not kept.
const browserStorage: Storage = {
  async read(name) {
    try {
      return parse(localStorage.getItem(key(name)));
    } catch {
      return null;
    }
  },
  async write(name, data) {
    try {
      localStorage.setItem(key(name), JSON.stringify(data));
    } catch (err) {
      console.error(`saving ${name} failed`, err);
    }
  },
  watch(name, onChange) {
    window.addEventListener("storage", (e) => {
      if (e.key === key(name)) onChange(parse(e.newValue));
    });
  },
};

export const storage: Storage = window.api ? desktopStorage(window.api) : browserStorage;
