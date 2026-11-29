// Load the existing analytics client on these pages only for a referred visit.
const source = new URLSearchParams(location.search).get('utm_source');
const host = document.referrer ? new URL(document.referrer).hostname : '';
let returning = false;
try {
  returning = host === location.hostname && !!sessionStorage.getItem('adonisiq_chatgpt_landing');
} catch {
  // Attribution still works on the landing page without session storage.
}
if (source ? source.toLowerCase() === 'chatgpt.com' : host === 'chatgpt.com' || returning) {
  import('./heycatch-analytics.js');
} else {
  try { sessionStorage.removeItem('adonisiq_chatgpt_landing'); } catch {}
}
