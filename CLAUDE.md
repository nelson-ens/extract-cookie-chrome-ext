# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Chrome browser extension designed to extract specific authentication cookies from web pages based on configurable domain-cookie mappings. The extension provides automated cookie extraction for development and API testing purposes, allowing users to configure custom domain-cookie rules for any website.

## Architecture

### Core Files
- `manifest.json` - Chrome extension manifest (v3) defining permissions and structure
- `background.js` - Service worker for extension lifecycle management  
- `popup.html` - Extension popup UI with modern styling and responsive design
- `popup.js` - Main logic for domain-specific cookie extraction and auto-copy functionality
- `options.html` - Configuration page for managing domain-cookie mappings
- `options.js` - Settings management for configurable domain-cookie rules
- `package.json` - NPM package configuration with build and packaging scripts

### Key Components
- **Domain-Cookie Mapping**: Configurable rules that map specific domains to specific cookie names
- **Auto-Extraction & Copy**: Automatically extracts and copies the target cookie value to clipboard when popup opens
- **Configuration Interface**: Options page for managing domain-cookie mappings with validation
- **Smart Domain Matching**: Supports both exact domain matching and subdomain matching
- **Error Handling**: Comprehensive error messages and user feedback

### Extension Permissions
- `cookies` - Read cookies from websites
- `activeTab` - Access current tab information
- `storage` - Store extension configuration data
- `host_permissions` - Access all HTTP/HTTPS sites

## Development Commands

Available npm scripts for development and packaging:

- `npm run dev` - Shows instructions for loading the extension in development mode
- `npm run reload` - Shows instructions for reloading the extension after changes
- `npm run build` - Cleans and packages the extension
- `npm run package` - Creates a distributable ZIP file in the dist/ directory
- `npm run clean` - Removes dist directory and recreates it

### Manual Development Steps
1. **Load Extension**: Go to `chrome://extensions/`, enable Developer mode, click "Load unpacked" and select this directory
2. **Reload Extension**: After code changes, click the reload button on the extension card in `chrome://extensions/`
3. **Debug**: Use Chrome DevTools on the popup (right-click extension icon → Inspect popup) or background script (click "service worker" link)

## Key Functionality

### Domain-Cookie Mapping System (`popup.js:19-30`, `options.js:16-32`)
- Uses Chrome storage API to persist domain-cookie mappings
- Default mapping: `admin.hlx.page` → `auth_token`
- Supports exact domain matching and subdomain matching
- Configuration managed through options page

### Cookie Extraction Logic (`popup.js:32-44`)
- Gets current active tab and extracts domain from URL
- Loads domain-cookie mappings from Chrome storage
- Finds matching mapping using smart domain matching algorithm
- Retrieves target cookie by name from current domain
- Auto-copies cookie value to clipboard

### Configuration Interface (`options.js`)
- Add, edit, and remove domain-cookie mappings
- Input validation and duplicate domain detection
- Real-time settings persistence with Chrome storage sync
- User-friendly error messages and status feedback

### Smart Domain Matching (`popup.js:65-81`)
The extension uses a two-tier matching system:
1. **Exact Match**: Direct domain comparison (e.g., `api.example.com`)
2. **Subdomain Match**: Matches subdomains (e.g., `dev.api.example.com` matches rule for `api.example.com`)

### Keyboard Shortcut
The extension includes a keyboard shortcut `Ctrl+Shift+E` for cookie extraction (defined in manifest.json:23-29)