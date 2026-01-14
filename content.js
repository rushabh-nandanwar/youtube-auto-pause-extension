// Content script for YouTube pages using Page Visibility API
let isEnabled = true;
let wasPlayingBeforeHidden = false;

// Get the YouTube video element
function getVideoElement() {
  return document.querySelector('video');
}

// Handle visibility changes (tab switch)
function handleVisibilityChange() {
  if (!isEnabled) {
    return;
  }

  const video = getVideoElement();

  if (!video) {
    return;
  }

  if (document.hidden) {
    // Tab is hidden (user switched away)
    if (!video.paused) {
      wasPlayingBeforeHidden = true;
      video.pause();
      console.log('YouTube Auto Pause: Video paused (tab hidden)');
    } else {
      wasPlayingBeforeHidden = false;
    }
  } else {
    // Tab is visible again (user came back)
    if (wasPlayingBeforeHidden) {
      video.play().catch(err => {
        console.log('YouTube Auto Pause: Could not auto-play:', err);
      });
      console.log('YouTube Auto Pause: Video resumed (tab visible)');
      wasPlayingBeforeHidden = false;
    }
  }
}

// Add visibility change listener
document.addEventListener('visibilitychange', handleVisibilityChange);

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleFeature') {
    isEnabled = request.enabled;
    console.log('YouTube Auto Pause: Feature', isEnabled ? 'enabled' : 'disabled');
  }
  sendResponse({ success: true });
});

// Check storage on page load
chrome.storage.local.get('isEnabled', (result) => {
  isEnabled = result.isEnabled !== undefined ? result.isEnabled : true;
  console.log('YouTube Auto Pause: Extension loaded, feature is', isEnabled ? 'enabled' : 'disabled');
});

// Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.isEnabled) {
    isEnabled = changes.isEnabled.newValue;
  }
});

// For YouTube's dynamic page loading (SPA behavior)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    wasPlayingBeforeHidden = false;
  }
}).observe(document, { subtree: true, childList: true });

console.log('YouTube Auto Pause extension loaded');
