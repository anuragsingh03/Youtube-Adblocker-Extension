// Auto-skip skippable ads
function skipAd() {
  const skipBtn = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button');
  if (skipBtn) skipBtn.click();
}

// Hide overlay/banner ads
function hideAdOverlays() {
  const adSelectors = [
    '.ytp-ad-overlay-container',
    '.ytp-ad-text-overlay',
    '.ytp-ad-image-overlay',
    '#masthead-ad',
    '.ytd-display-ad-renderer',
    'ytd-banner-promo-renderer',
    '#player-ads',
    'ytd-ad-slot-renderer',
  ];

  adSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.style.display = 'none';
    });
  });
}

// Mute + fast-forward video ads
function skipVideoAd() {
  const video = document.querySelector('video');
  const adShowing = document.querySelector('.ad-showing');

  if (video && adShowing) {
    video.muted = true;
    if (video.duration && video.currentTime < video.duration - 0.1) {
      video.currentTime = video.duration; // jump to end
    }
  }
}

// Run repeatedly
setInterval(() => {
  skipAd();
  hideAdOverlays();
  skipVideoAd();
}, 300);

// Also observe DOM changes
const observer = new MutationObserver(() => {
  skipAd();
  hideAdOverlays();
  skipVideoAd();
});

observer.observe(document.body, { childList: true, subtree: true });