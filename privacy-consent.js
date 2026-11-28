(() => {
  const consentKey = 'logicRoveAnalyticsConsent';
  const measurementId = 'G-5GGHXR3JFT';

  function startAnalytics() {
    if (window.logicRoveAnalyticsStarted) return;
    window.logicRoveAnalyticsStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    document.head.appendChild(tag);
  }

  function showBanner() {
    if (document.getElementById('logicrove-consent-banner')) return;
    const banner = document.createElement('aside');
    banner.id = 'logicrove-consent-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Analytics cookie choice');
    banner.innerHTML = '<p>LogicRove uses Google Analytics to understand visits and improve the site. Analytics stays off unless you allow it. <a href="/privacy.html">Read the privacy notice</a>.</p><div class="consent-actions"><button type="button" data-consent="allow">Allow analytics</button><button type="button" data-consent="reject">Reject analytics</button></div>';
    banner.addEventListener('click', (event) => {
      const choice = event.target.closest('[data-consent]');
      if (!choice) return;
      const accepted = choice.dataset.consent === 'allow';
      try { localStorage.setItem(consentKey, accepted ? 'accepted' : 'rejected'); } catch (_) {}
      banner.remove();
      if (accepted) {
        startAnalytics();
      } else if (window.logicRoveAnalyticsStarted) {
        window['ga-disable-' + measurementId] = true;
        if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
      }
    });
    document.body.appendChild(banner);
  }

  let consent = null;
  try { consent = localStorage.getItem(consentKey); } catch (_) {}
  if (consent === 'accepted') startAnalytics();
  else if (consent !== 'rejected') showBanner();

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-open-cookie-settings]')) return;
    event.preventDefault();
    try { localStorage.removeItem(consentKey); } catch (_) {}
    showBanner();
  });
})();
