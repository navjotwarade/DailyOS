# Daily Discipline Tracker

A lightweight installable-style daily checklist app. Entries are stored locally in the browser.

## Run and publish

1. Create a GitHub repository and upload all files in this folder to its root.
2. In **Settings → Pages**, deploy from branch `main`, folder `/ (root)`.
3. Open the published HTTPS URL.

## Install on iPhone and enable notifications

1. Use Safari on iPhone with iOS/iPadOS 16.4 or later.
2. Open the HTTPS GitHub Pages URL.
3. Tap **Share → Add to Home Screen → Add**.
4. Launch the app from its Home Screen icon (not from the Safari tab).
5. Tap **Enable reminders** and choose **Allow**. A test notification should appear.
6. If needed, open **Settings → Notifications → Daily Discipline** and allow notifications; check Focus modes too.

## Important reminder delivery limitation

The app can display a midnight reminder while it is running. The service worker is also prepared to display incoming Web Push messages. However, an ordinary web page cannot schedule its own exact local notification for midnight while iOS has suspended or closed it. For reliable background midnight reminders, a Web Push backend must be configured: generate VAPID keys, subscribe the installed app, store its push subscription on a server, and have the server send a push at the chosen local time. The included static GitHub Pages files alone cannot send that background push.

## Data and backup

Data stays in this browser on this device. Use **Export backup** regularly. Clearing browser website data can erase history.
