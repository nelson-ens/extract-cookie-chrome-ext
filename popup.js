document.addEventListener('DOMContentLoaded', function() {
  const contentDiv = document.getElementById('content');

  async function extractAndCopyToken() {
    try {
      // Get current active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab || !tab.url) {
        showStatus('Unable to access current tab', 'error');
        autoClose(2000);
        return;
      }

      // Parse the current domain from the tab URL
      const url = new URL(tab.url);
      const currentDomain = url.hostname;

      // Load domain-cookie mappings from storage
      const result = await chrome.storage.sync.get(['domainCookieMappings']);
      const mappings = result.domainCookieMappings || getDefaultMappings();

      // Find matching mapping for current domain
      const mapping = findMatchingMapping(currentDomain, mappings);

      if (!mapping) {
        showStatus(`No rule configured for ${currentDomain}`, 'error');
        showConfigureButton();
        return;
      }

      // Get cookies for the current domain
      const cookies = await chrome.cookies.getAll({ domain: currentDomain });
      
      // Find the specific cookie we're looking for
      const targetCookie = cookies.find(cookie => 
        cookie.name.toLowerCase() === mapping.cookieName.toLowerCase()
      );

      if (!targetCookie) {
        showStatus(`Cookie "${mapping.cookieName}" not found on ${currentDomain}`, 'error');
        autoClose(3000);
        return;
      }

      // Auto-copy the token value
      await navigator.clipboard.writeText(targetCookie.value);
      
      showStatus(`✓ Copied ${mapping.cookieName}!`, 'success');
      autoClose(1000);

    } catch (error) {
      console.error('Error extracting token:', error);
      showStatus('Error occurred', 'error');
      autoClose(2000);
    }
  }

  function getDefaultMappings() {
    return [
      { domain: 'admin.hlx.page', cookieName: 'auth_token' }
    ];
  }

  function findMatchingMapping(currentDomain, mappings) {
    // First try exact match
    let mapping = mappings.find(m => m.domain.toLowerCase() === currentDomain.toLowerCase());
    
    // If no exact match, try subdomain matching
    if (!mapping) {
      mapping = mappings.find(m => {
        const mappingDomain = m.domain.toLowerCase();
        const domain = currentDomain.toLowerCase();
        
        // Check if current domain ends with the mapping domain (subdomain match)
        return domain.endsWith('.' + mappingDomain) || domain === mappingDomain;
      });
    }
    
    return mapping;
  }

  function showStatus(message, type) {
    contentDiv.innerHTML = `<div class="status ${type}">${message}</div>`;
  }

  function showConfigureButton() {
    contentDiv.innerHTML = `
      <div class="status error">No rule configured for this domain</div>
      <div style="margin-top: 12px; text-align: center;">
        <button id="configure-btn" style="
          padding: 8px 16px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          font-weight: 500;
        ">Configure Rules</button>
      </div>
    `;
    
    document.getElementById('configure-btn').addEventListener('click', () => {
      chrome.runtime.openOptionsPage();
    });
  }

  function autoClose(delay) {
    setTimeout(() => {
      window.close();
    }, delay);
  }

  // Auto-extract and copy on popup open
  extractAndCopyToken();
});