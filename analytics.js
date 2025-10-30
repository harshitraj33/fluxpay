// Simple analytics helper with GA4 gtag snippet placeholder and a mock dashboard
// Replace MEASUREMENT_ID with your GA4 Measurement ID (G-XXXXXXXX) to enable basic pageview tracking.

(function(){
  const MEASUREMENT_ID = 'G-MEASUREMENT_ID_REPLACE_ME'; // <- replace this

  function injectGtag(id){
    if(!id || id.includes('REPLACE')) return;
    const s1 = document.createElement('script');
    s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s1);

    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments)}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', id);
  }

  function displayMockMetrics(){
    // Demo values — when connecting to the Analytics Data API, replace these by real values
    document.getElementById('metric-pageviews').innerText = '4,213';
    document.getElementById('metric-sessions').innerText = '1,842';
    document.getElementById('metric-bounce').innerText = '37%';
    document.getElementById('metric-duration').innerText = '00:02:43';
  }

  function wireUI(){
    document.getElementById('loadMock').addEventListener('click', displayMockMetrics);
    // Social links placeholder
    document.getElementById('fbLink').href = 'https://www.facebook.com/your-page';
    document.getElementById('xLink').href = 'https://x.com/your-handle';
    document.getElementById('igLink').href = 'https://www.instagram.com/your-handle';
  }

  // NOTE: To fetch real GA metrics, you must call the Google Analytics Data API from a server
  // (because it requires OAuth2 or a service-account key). Example flow:
  // 1) Create service account and grant Analytics Data API Reader role to the property
  // 2) Build a small server endpoint that authenticates to Google and fetches metrics
  // 3) Your client fetches that endpoint and displays the values. See README for steps.

  // Initialize
  injectGtag(MEASUREMENT_ID);
  wireUI();

})();
