# Cookie Extractor Extension

A Chrome browser extension for extracting authentication cookies from web pages, specifically designed for development and API testing workflows. The extension provides automated cookie extraction with configurable domain-cookie mappings.

## Features

- **Automated Cookie Extraction**: Automatically extracts and copies authentication cookies to clipboard
- **Configurable Domain Mappings**: Set up custom rules for different domains and cookie names
- **Smart Domain Matching**: Supports both exact domain and subdomain matching
- **One-Click Operation**: Simply click the extension icon to extract and copy the target cookie
- **Keyboard Shortcut**: Quick access via `Ctrl+Shift+E`
- **Configuration Interface**: Easy-to-use options page for managing domain-cookie mappings

## Installation

### From Source
1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory
5. The extension icon should appear in your browser toolbar

### Packaging for Distribution
```bash
npm run build
```
This creates a `cookie-extractor-extension.zip` file in the `dist/` directory that can be distributed or uploaded to the Chrome Web Store.

## Usage

### Basic Usage
1. Navigate to a website where you want to extract an authentication cookie
2. Click the extension icon in the toolbar (or use `Ctrl+Shift+E`)
3. If a matching rule exists, the cookie value will be automatically copied to your clipboard
4. A status message will confirm the successful extraction

### Configuration
1. Right-click the extension icon and select "Options" (or click "Configure Rules" if no rule exists for the current domain)
2. Add domain-cookie mappings using the configuration interface
3. Click "Save Settings" to persist your configuration

#### Default Configuration
The extension comes pre-configured with:
- Domain: `admin.hlx.page`
- Cookie Name: `auth_token`

#### Adding New Mappings
1. Click "Add Mapping" in the options page
2. Enter the target domain (e.g., `api.example.com`)
3. Enter the cookie name to extract (e.g., `session_token`)
4. Save your settings

### Domain Matching Rules
The extension uses intelligent domain matching:

- **Exact Match**: `api.example.com` matches exactly `api.example.com`
- **Subdomain Match**: A rule for `example.com` will also match `api.example.com`, `dev.api.example.com`, etc.

## Development

### Project Structure
```
cookie-extractor-extension/
├── manifest.json          # Extension manifest (Chrome Extension Manifest V3)
├── popup.html            # Extension popup UI
├── popup.js              # Main extraction logic
├── options.html          # Configuration page
├── options.js            # Configuration management
├── background.js         # Extension background service worker
├── package.json          # NPM configuration and scripts
├── CLAUDE.md            # Development guidance for Claude Code
└── README.md            # This file
```

### Development Commands

```bash
# Show development instructions
npm run dev

# Show reload instructions  
npm run reload

# Build and package extension
npm run build

# Package only (create ZIP)
npm run package

# Clean dist directory
npm run clean
```

### Development Workflow

1. **Initial Setup**: Load the extension in Chrome via `chrome://extensions/`
2. **Code Changes**: Edit source files as needed
3. **Reload**: Click the reload button for the extension in `chrome://extensions/`
4. **Testing**: Test functionality on target websites
5. **Debug**: Use Chrome DevTools to debug popup or background scripts

### Debugging

- **Popup Scripts**: Right-click extension icon → "Inspect popup"
- **Background Scripts**: Go to `chrome://extensions/` → Click "service worker" link
- **Options Page**: Right-click on options page → "Inspect"

## Technical Details

### Permissions
The extension requires the following permissions:
- `cookies`: Read cookies from websites
- `activeTab`: Access information about the current active tab
- `storage`: Store configuration data
- `host_permissions`: Access to all HTTP/HTTPS sites for cookie extraction

### Storage
Configuration is stored using Chrome's `chrome.storage.sync` API, which synchronizes settings across devices when the user is signed into Chrome.

### Security Considerations
- The extension only reads cookies; it never modifies or deletes them
- Cookie values are only copied to the clipboard and not transmitted anywhere
- All functionality is client-side with no external network requests
- Storage is limited to domain-cookie mapping configuration

## API Reference

### Key Functions

#### `popup.js`
- `extractAndCopyToken()`: Main extraction logic
- `findMatchingMapping(domain, mappings)`: Smart domain matching
- `getDefaultMappings()`: Returns default configuration

#### `options.js`
- `loadSettings()`: Load configuration from storage
- `saveSettings()`: Persist configuration to storage
- `addMapping()`: Add new domain-cookie mapping
- `renderMappings()`: Update UI with current mappings

## Troubleshooting

### Common Issues

**"No rule configured for this domain"**
- Solution: Add a domain-cookie mapping in the options page for the current domain

**"Cookie '[name]' not found"**
- The specified cookie doesn't exist on the current domain
- Verify the cookie name is correct and the cookie exists in browser DevTools

**Extension not working after installation**
- Ensure the extension is enabled in `chrome://extensions/`
- Check that you're on an HTTP/HTTPS page (not chrome:// or other protocol)
- Verify the domain has the expected cookie set

**Clipboard not working**
- Ensure the popup has focus when copying occurs
- Some browsers require user interaction before clipboard access

### Debug Steps
1. Open Chrome DevTools on the target page
2. Check the Application → Cookies section to verify the target cookie exists
3. Open extension popup and check console for error messages
4. Verify domain-cookie mapping exists in extension options

## Contributing

This project welcomes contributions for bug fixes and feature enhancements related to authentication cookie extraction for development workflows.

### Development Guidelines
- Follow existing code style and patterns
- Test changes thoroughly with different domains and cookie configurations
- Ensure compatibility with Chrome Extension Manifest V3
- Update documentation for any new features or configuration options

## License

MIT License - see package.json for details