import { analytics } from 'https://esm.sh/@heycatch/sdk@0.8.0';
import { searchReferral, searchKey, referrerHost } from './search-referral.js';

analytics.init({
  projectKey: 'hck_pk_silUEQH7k3cSgfA4A9lA41e3VCGYlnbW',
  install: { framework: 'web', agent: 'codex' },
  requestBatching: false,
});

const sourceKey = 'adonisiq_chatgpt_landing';
const incomingSource = new URLSearchParams(location.search).get('utm_source');
const referrer = referrerHost();
const internal = referrer === location.hostname;
const fromChatGPT = incomingSource
  ? incomingSource.toLowerCase() === 'chatgpt.com'
  : referrer === 'chatgpt.com';
let landing = fromChatGPT ? location.pathname : null;

try {
  if (landing) sessionStorage.setItem(sourceKey, landing);
  else if (internal && !incomingSource) landing = sessionStorage.getItem(sourceKey);
  else sessionStorage.removeItem(sourceKey);
} catch {
  // The current landing page can still measure clicks when storage is unavailable.
}

if (fromChatGPT) analytics.trackEvent('chatgpt_referral_visit', { landing_page: landing });

// Search-referral attribution remains separate from actual Play/App Store conversion.
const engine = fromChatGPT ? null : searchReferral();
let search = engine ? { engine, landing_page: location.pathname } : null;
try {
  if (search) sessionStorage.setItem(searchKey, JSON.stringify(search));
  else if (!fromChatGPT && internal && !incomingSource) {
    const saved = sessionStorage.getItem(searchKey);
    if (saved) search = JSON.parse(saved);
  } else sessionStorage.removeItem(searchKey);
} catch {}
if (engine && search) analytics.trackEvent('search_referral_visit', search);
function trackStore(eventType, platform) {
  const payload = { platform, click_page: location.pathname };
  if (landing) analytics.trackEvent('chatgpt_' + eventType, { ...payload, landing_page: landing });
  if (search) analytics.trackEvent('search_referral_' + eventType, { ...payload, ...search });
}
document.addEventListener('adonisiq:store-redirect', event => {
  if (event.detail?.platform === 'ios' || event.detail?.platform === 'android')
    trackStore('store_redirect', event.detail.platform);
});

document.addEventListener('click', event => {
  const anchor = event.target.closest?.('a[href]');
  if (!anchor || (!landing && !search)) return;
  const url = new URL(anchor.href, location.href);
  let platform;
  if (url.hostname === 'apps.apple.com' && url.pathname.includes('id6798106536')) platform = 'ios';
  if (url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.adonisiq.app') platform = 'android';
  if (platform) trackStore('store_click', platform);
  else if (url.hostname === location.hostname && url.pathname === '/download/') {
    if (landing) analytics.trackEvent('chatgpt_download_intent', { landing_page: landing, click_page: location.pathname });
    if (search) analytics.trackEvent('search_referral_download_intent', { ...search, click_page: location.pathname });
  }
}, true);
