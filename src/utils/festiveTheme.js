/**
 * Determines whether the Christmas & New Year festive theme is active.
 * Automatically active throughout December (Dec 1 – Dec 31) and
 * automatically turns off after December 31st (starting January 1st).
 */
export function isFestiveSeason(date = new Date()) {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();
  return month === 11 && day >= 1 && day <= 31;
}

export function isFestiveActive(themeOverride = 'auto', date = new Date()) {
  if (themeOverride === 'festive') return true;
  if (themeOverride === 'standard') return false;
  return isFestiveSeason(date);
}

export function getFestiveStatusText(themeOverride = 'auto', date = new Date()) {
  const active = isFestiveActive(themeOverride, date);
  if (themeOverride === 'festive') {
    return 'Forced ON by Admin (Christmas & New Year Theme)';
  }
  if (themeOverride === 'standard') {
    return 'Forced OFF by Admin (Standard ONEBITE Theme)';
  }
  if (active) {
    const daysLeft = 31 - date.getDate();
    return `Auto-Active (Dec ${date.getDate()}) — Automatically turns off after Dec 31 (${daysLeft} day${daysLeft === 1 ? '' : 's'} left)`;
  }
  return 'Auto-Expired (After Dec 31) — Standard ONEBITE Theme Active';
}
