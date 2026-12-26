// The LIVE app's settings. tools/publish-live.sh posts this file as js/config.js; it is never used by the test app.
// The URL and the "publishable" key are meant to be public (sign-in and database rules protect the data).
// NEVER put a secret key, service_role key or password here.
window.BSM_CONFIG = {
  env: 'live',
  supabaseUrl: 'https://ortefdtifnoxtjztcfyx.supabase.co',
  publishableKey: 'sb_publishable_30nr3pFwZUw41sCOzboP5Q_kVXrbk2s',
};
