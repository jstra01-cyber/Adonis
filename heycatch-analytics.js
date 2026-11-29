import { analytics } from 'https://esm.sh/@heycatch/sdk@0.8.0';

analytics.init({
  projectKey: 'hck_pk_silUEQH7k3cSgfA4A9lA41e3VCGYlnbW',
  install: { framework: 'web', agent: 'codex' },
  requestBatching: false,
});

const sourceKey = 'adonisiq_chatgpt_landing';
const incomingSource = new URLSearchParams(location.search).get('utm_source');
const referrer = document.referrer ? new URL(document.referrer).hostname : '';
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

document.addEventListener('click', event => {
  const anchor = event.target.closest?.('a[href]');
  if (!anchor || !landing) return;
  const url = new URL(anchor.href, location.href);
  let platform;
  if (url.hostname === 'apps.apple.com' && url.pathname.includes('id6798106536')) platform = 'ios';
  if (url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.adonisiq.app') platform = 'android';
  if (platform) analytics.trackEvent('chatgpt_store_click', { platform, landing_page: landing, click_page: location.pathname });
}, true);
