export const preferenceKey = 'linguista-plugin-settings-v1';
export const defaultPreferences = Object.freeze({ aiEnabled: true, theme: 'light', browser: 'plugin', sidebar: true });
const themes = ['light', 'dusk', 'dark'];
function resolveTheme(stored, legacy, hour) {
  // Pin the palette that the old local-time schedule would have shown on upgrade.
  if ((stored ?? legacy) === 'auto') {
    if (hour < 6 || hour >= 22) return 'dark';
    return hour < 14 ? 'light' : 'dusk';
  }
  return [stored, legacy].find(theme => themes.includes(theme)) ?? defaultPreferences.theme;
}
export function normalizePreferences(value, legacyTheme, hour = new Date().getHours()) {
  const input = value && typeof value === 'object' ? value : {};
  return {
    aiEnabled: typeof input.aiEnabled === 'boolean' ? input.aiEnabled : true,
    theme: resolveTheme(input.theme, legacyTheme, hour),
    browser: ['plugin', 'system'].includes(input.browser) ? input.browser : 'plugin',
    sidebar: typeof input.sidebar === 'boolean' ? input.sidebar : true,
  };
}
