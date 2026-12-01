// Build (or rebuild) the context menu from saved cities
async function buildMenu() {
  await chrome.contextMenus.removeAll();

  const data   = await chrome.storage.local.get(['tatw_cities_meta']);
  const cities = data.tatw_cities_meta || [];

  if (cities.length === 0) {
    // No saved cities yet — single flat item, opens popup with local-tz time
    chrome.contextMenus.create({
      id:       'tatw-local',
      title:    '🌍 חשב שעות עולמיות',
      contexts: ['selection']
    });
    return;
  }

  // Parent item (hovering reveals submenu)
  chrome.contextMenus.create({
    id:       'tatw-parent',
    title:    '🌍 חשב שעות עולמיות',
    contexts: ['selection']
  });

  // One child per saved city
  for (const city of cities) {
    chrome.contextMenus.create({
      id:       `tatw-city-${city.id}`,
      parentId: 'tatw-parent',
      title:    `${city.flag}  ${city.he}`,
      contexts: ['selection']
    });
  }
}

// Build on install, rebuild whenever the user adds/removes cities
chrome.runtime.onInstalled.addListener(buildMenu);
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.tatw_cities_meta) buildMenu();
});

// ── Time parser ───────────────────────────────
function parseTime(text) {
  // HH:MM [am/pm]
  let m = text.match(/\b(\d{1,2}):(\d{2})\s*(am|pm)?\b/i);
  if (m) {
    let h  = parseInt(m[1]);
    const min = parseInt(m[2]);
    const ap  = (m[3] || '').toLowerCase();
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
    if (h > 23) return null;
    return { h, m: Math.round(min / 15) * 15 % 60 };
  }
  // H am/pm
  m = text.match(/\b(\d{1,2})\s*(am|pm)\b/i);
  if (m) {
    let h  = parseInt(m[1]);
    const ap = m[2].toLowerCase();
    if (ap === 'pm' && h < 12) h += 12;
    if (ap === 'am' && h === 12) h = 0;
    if (h > 23) return null;
    return { h, m: 0 };
  }
  return null;
}

// ── Context menu click ────────────────────────
chrome.contextMenus.onClicked.addListener((info) => {
  const raw    = (info.selectionText || '').trim();
  const parsed = parseTime(raw);

  // Extract city id from menu item id (e.g. "tatw-city-il" → "il")
  const cityId = info.menuItemId.startsWith('tatw-city-')
    ? info.menuItemId.replace('tatw-city-', '')
    : null;

  chrome.storage.session.set(
    { pendingTime: parsed, pendingCityId: cityId, rawText: raw },
    () => {
      chrome.windows.create({
        url:     chrome.runtime.getURL('popup.html'),
        type:    'popup',
        width:   400,
        height:  620,
        focused: true
      });
    }
  );
});
