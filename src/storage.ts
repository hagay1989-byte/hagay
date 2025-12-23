type StoredValue = { value: string };

export const storage = {
  async get(key: string): Promise<StoredValue | null> {
    try {
      const v = localStorage.getItem(key);
      if (v === null) return null;
      return { value: v };
    } catch {
      return null;
    }
  },
  async set(key: string, value: string): Promise<void> {
    localStorage.setItem(key, value);
  }
};
