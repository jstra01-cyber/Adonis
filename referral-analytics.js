// Load the existing, privacy-disclosed analytics client only for search/ChatGPT referrals and their subsequent internal visits.
import { searchReferral, searchKey, referrerHost } from './search-referral.js';
const source = new URLSearchParams(location.search).get('utm_source');
const host = referrerHost();
let returning = false;
try {
  returning = host === location.hostname &&
    !!(sessionStorage.getItem('adonisiq_chatgpt_landing') || sessionStorage.getItem(searchKey));
} catch {}
const chat = source ? source.toLowerCase() === 'chatgpt.com' : host === 'chatgpt.com';
if (chat || searchReferral() || (returning && !source)) {
  import('./heycatch-analytics.js');
} else {
  try {
    sessionStorage.removeItem('adonisiq_chatgpt_landing');
    sessionStorage.removeItem(searchKey);
  } catch {}
}
