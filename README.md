# Daily Discipline Tracker

A lightweight, installable-style daily checklist app. No framework or account required.

## Run locally
Open `index.html` in a modern browser. Checklist entries are stored in that browser's local storage.

## Publish on GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html`, `manifest.json`, and `sw.js` to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the published Pages URL over HTTPS.

## Install on iPhone
1. Open the published HTTPS URL in Safari.
2. Tap Share → Add to Home Screen → Add.
3. Launch it from the new Home Screen icon.

## Reminder limitation
The app can show its midnight reminder only while the page/app is running and the browser allows notifications. A web page cannot reliably schedule an exact local notification at midnight when fully closed or suspended, especially on iOS. For dependable closed-app reminders, this needs a native iOS app with scheduled local notifications (or a separate reminder service).

## Data
Data stays in this browser on this device. Use **Export backup** periodically. Clearing browser website data can erase the checklist history.
