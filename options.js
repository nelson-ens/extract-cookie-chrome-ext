document.addEventListener('DOMContentLoaded', function() {
  const mappingList = document.getElementById('mapping-list');
  const addMappingBtn = document.getElementById('add-mapping');
  const saveSettingsBtn = document.getElementById('save-settings');
  const statusMessage = document.getElementById('status-message');

  let mappings = [];

  // Load existing settings on page load
  loadSettings();

  // Event listeners
  addMappingBtn.addEventListener('click', addMapping);
  saveSettingsBtn.addEventListener('click', saveSettings);

  async function loadSettings() {
    try {
      const result = await chrome.storage.sync.get(['domainCookieMappings']);
      mappings = result.domainCookieMappings || getDefaultMappings();
      renderMappings();
    } catch (error) {
      console.error('Error loading settings:', error);
      mappings = getDefaultMappings();
      renderMappings();
    }
  }

  function getDefaultMappings() {
    return [
      { domain: 'admin.hlx.page', cookieName: 'auth_token' }
    ];
  }

  function renderMappings() {
    mappingList.innerHTML = '';

    if (mappings.length === 0) {
      mappingList.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <p>No domain mappings configured yet.<br>Click "Add Mapping" to get started.</p>
        </div>
      `;
      return;
    }

    mappings.forEach((mapping, index) => {
      const mappingItem = document.createElement('div');
      mappingItem.className = 'mapping-item';
      mappingItem.innerHTML = `
        <div class="input-group">
          <div class="domain-label">Domain</div>
          <input 
            type="text" 
            placeholder="example.com" 
            value="${mapping.domain || ''}"
            data-index="${index}"
            data-field="domain"
            class="mapping-input"
          >
        </div>
        <div class="input-group">
          <div class="cookie-label">Cookie Name</div>
          <input 
            type="text" 
            placeholder="auth_token" 
            value="${mapping.cookieName || ''}"
            data-index="${index}"
            data-field="cookieName"
            class="mapping-input"
          >
        </div>
        <button class="btn btn-remove" data-index="${index}">Remove</button>
      `;
      mappingList.appendChild(mappingItem);
    });

    // Add event listeners for inputs and remove buttons
    const inputs = mappingList.querySelectorAll('.mapping-input');
    inputs.forEach(input => {
      input.addEventListener('input', handleInputChange);
    });

    const removeButtons = mappingList.querySelectorAll('.btn-remove');
    removeButtons.forEach(button => {
      button.addEventListener('click', handleRemoveMapping);
    });
  }

  function handleInputChange(event) {
    const index = parseInt(event.target.dataset.index);
    const field = event.target.dataset.field;
    const value = event.target.value.trim();

    if (mappings[index]) {
      mappings[index][field] = value;
    }
  }

  function handleRemoveMapping(event) {
    const index = parseInt(event.target.dataset.index);
    mappings.splice(index, 1);
    renderMappings();
  }

  function addMapping() {
    mappings.push({ domain: '', cookieName: '' });
    renderMappings();
    
    // Focus on the first input of the new mapping
    const lastMappingInputs = mappingList.querySelectorAll('.mapping-item:last-child .mapping-input');
    if (lastMappingInputs.length > 0) {
      lastMappingInputs[0].focus();
    }
  }

  async function saveSettings() {
    // Validate mappings
    const validMappings = mappings.filter(mapping => 
      mapping.domain.trim() !== '' && mapping.cookieName.trim() !== ''
    );

    if (validMappings.length === 0) {
      showStatus('Please add at least one valid domain-cookie mapping.', 'error');
      return;
    }

    // Check for duplicate domains
    const domains = validMappings.map(m => m.domain.toLowerCase());
    const uniqueDomains = new Set(domains);
    if (domains.length !== uniqueDomains.size) {
      showStatus('Duplicate domains found. Each domain should have only one mapping.', 'error');
      return;
    }

    try {
      // Clean up the mappings (trim whitespace)
      const cleanMappings = validMappings.map(mapping => ({
        domain: mapping.domain.trim(),
        cookieName: mapping.cookieName.trim()
      }));

      await chrome.storage.sync.set({
        domainCookieMappings: cleanMappings
      });

      mappings = cleanMappings;
      renderMappings();
      showStatus('Settings saved successfully!', 'success');
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        hideStatus();
      }, 3000);

    } catch (error) {
      console.error('Error saving settings:', error);
      showStatus('Failed to save settings. Please try again.', 'error');
    }
  }

  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-message status-${type}`;
    statusMessage.style.display = 'block';
  }

  function hideStatus() {
    statusMessage.style.display = 'none';
  }
});