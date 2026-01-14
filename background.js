// Background service worker
// Initialize storage with default value
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ isEnabled: true });
  console.log('YouTube Auto Pause: Extension installed');
});

// Listen for storage changes and notify all YouTube tabs
chrome.storage.onChanged.addListener(async (changes, namespace) => {
  if (changes.isEnabled) {
    const tabs = await chrome.tabs.query({ url: '*://*.youtube.com/*' });
    tabs.forEach(tab => {
      chrome.tabs.sendMessage(tab.id, {
        action: 'toggleFeature',
        enabled: changes.isEnabled.newValue
      }).catch(() => {});
    });
  }
});
