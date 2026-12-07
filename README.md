# Multi Copy

A Chrome extension that collects several selections and pastes them all at once.

## Install
1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh any tabs that were already open.

## Use
- Select text and press **Alt+C** to add it to the list.
- Press **Ctrl+V** to paste the whole list.
- Press **Alt+Shift+C** to start a new list.
- Change shortcuts at `chrome://extensions/shortcuts`.

## Limitations
- Collects text and its formatting from web pages only; images are not supported.
- Does not work on Chrome's own pages or the built-in PDF viewer.
- The content script runs on all websites. Collected items are stored unencrypted
  in the extension's local storage until cleared, so don't collect secrets.

Built with help from AI (Claude).
