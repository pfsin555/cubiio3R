# Cubiio3

## Independent PWA updates

The latest UI is in `index.html`. Reopen this app online to receive updates; the current page is not automatically reloaded while editing. After the first successful load, Canvas and file conversion work offline.

The manifest identity, service-worker scope, cache namespace and browser preferences are separate for this app. Activation deletes only old caches in this app's own scope. Machine API requests and user artwork are not cached by the service worker. Build and asset fingerprints are recorded in `pwa-build.json`.
