---
layout: ../layouts/Prose.astro
title: Privacy policy
description: What Lockra accesses on your phone, and why. Short version, nothing leaves your phone.
---

# Lockra Privacy Policy

_Last updated: 3 December 2026 (draft, before public release)_

Lockra is an app lock for Android. It is built to work entirely on your phone. This policy explains what it accesses and why.

## What Lockra collects

**Nothing.** Lockra has no account, no analytics, no advertising and no crash-reporting SDK. We (the developer) never receive information about you, your apps or how you use your phone. Lockra has no server.

## What Lockra stores on your phone

| Data | Why | Where it stays |
| --- | --- | --- |
| The list of apps you chose to lock, and any app groups | To know which apps to protect | On your phone only |
| A scrambled (hashed) version of your PIN or password | To check what you type. The PIN itself is never stored | On your phone only, excluded from backups and phone-to-phone transfers |
| A log of wrong PIN attempts (which app, when) | So you can see if someone tried to get in | On your phone only, deleted after 30 days or when you clear it |
| Intruder photos (only if you turn this on) | To show you who entered a wrong PIN | In Lockra's private storage on your phone only, deleted with the log entry (after 30 days or when you clear it) |
| Your settings | To remember your choices | On your phone only |

Uninstalling Lockra deletes all of this.

## Permissions Lockra uses

- **Usage access**: to see which app is currently open, so Lockra can show the lock screen in front of a locked app. This is read on your phone, used immediately and never saved or sent anywhere.
- **Display over other apps**: to show the lock screen on top of a locked app.
- **Notification access** (optional, only if you turn on Private notifications): to remove notifications from locked apps and replace them with a generic one showing only the app's name. Lockra looks at a notification only to decide whether to hide it. It never stores, logs or sends notification content.
- **List of installed apps**: to show you which apps you can lock, and to suggest apps worth locking in the Privacy check. This list is never sent anywhere.
- **Run in the background, start at boot, notifications**: to keep protection running and show the "Lockra is active" notification.
- **Camera** (optional, only if you turn on Intruder photo): to take one photo with the front camera after two wrong PINs in a row. Photos are never uploaded, shared or backed up.
- **Device admin** (optional, only if you turn on Protect Lockra): used only to stop Lockra being uninstalled while protection is on. Lockra declares no device admin policies, so it cannot wipe, lock or monitor your phone. Turn Protect Lockra off in the app to remove it.
- **Motion sensor** (optional, only if you turn on Shake to lock): to notice a firm shake. Readings are not stored.
- **Biometrics** (optional): to let you unlock with your fingerprint or face. Lockra never sees your fingerprint or face data; Android only tells it whether the check passed.

## Purchases

If you buy Lockra Premium, the payment is handled entirely by Google Play. We receive only what Google Play provides to every developer to confirm a purchase (an order ID). We do not receive your payment details. See [Google's privacy policy](https://policies.google.com/privacy).

## Children

Lockra does not collect personal information from anyone, including children.

## Changes

If this policy changes, the new version will be published at this address with a new date, and noted in the app's release notes.

## Contact

Questions about privacy or anything else: [support@awstudios.dev](mailto:support@awstudios.dev). Lockra is made by AW Studios.
