// Popup script
const toggleFeature = document.getElementById('toggleFeature');
const statusDiv = document.getElementById('status');

// Load current state
chrome.storage.local.get('isEnabled', (result) => {
  const isEnabled = result.isEnabled !== undefined ? result.isEnabled : true;
  toggleFeature.checked = isEnabled;
  updateStatus(isEnabled);
});

// Handle toggle changes
toggleFeature.addEventListener('change', () => {
  const isEnabled = toggleFeature.checked;
  chrome.storage.local.set({ isEnabled: isEnabled });
  updateStatus(isEnabled);

  // Show feedback
  statusDiv.style.transition = 'all 0.3s ease';
  statusDiv.style.transform = 'scale(1.05)';
  setTimeout(() => {
    statusDiv.style.transform = 'scale(1)';
  }, 200);
});

function updateStatus(isEnabled) {
  if (isEnabled) {
    statusDiv.textContent = '✓ Feature is enabled';
    statusDiv.className = 'status enabled';
  } else {
    statusDiv.textContent = '✗ Feature is disabled';
    statusDiv.className = 'status disabled';
  }
}
