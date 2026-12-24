// Classify known unpaid-eligible search referrals by hostname, without collecting
// query strings, search terms, or any user-entered fitness data.
export function searchReferral() {
  const params = new URLSearchParams(location.search);
  const medium = (params.get('utm_medium') || '').toLowerCase();
  if (['gclid','gbraid','wbraid','msclkid','dclid'].some(k => params.has(k)) ||
      /(^|[_-])(cpc|ppc|paid|display|cpm)([_-]|$)/.test(medium)) return null;
  let host = '';
  try { host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch {}
  if (/^(www\.)?google\.(com(\.[a-z]{2})?|co\.[a-z]{2}|[a-z]{2})$/.test(host)) return 'google';
  if (/^(www\.)?bing\.com$/.test(host)) return 'bing';
  if (/^(www\.)?duckduckgo\.com$/.test(host)) return 'duckduckgo';
  if (/(^|\.)search\.yahoo\.com$/.test(host)) return 'yahoo';
  if (host === 'search.brave.com') return 'brave';
  return null;
}
export const searchKey = 'adonisiq_search_landing_v1';
export function referrerHost() {
  try { return document.referrer ? new URL(document.referrer).hostname : ''; } catch { return ''; }
}
