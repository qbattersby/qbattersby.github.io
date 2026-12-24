(function () {
    'use strict';

    // Local reviews and preview hosts must not inflate production analytics.
    if (!['qbattersby.com', 'www.qbattersby.com'].includes(window.location.hostname)) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var tagManager = document.createElement('script');
    tagManager.async = true;
    tagManager.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-T897BK';
    document.head.appendChild(tagManager);
}());
