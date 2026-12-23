# ShetiMitra – Android-ready farmer/worker matching MVP

This is a mobile-first Progressive Web App (PWA). It can be installed from Chrome on Android and opens like an app. It is not yet a signed APK or a Play Store release.

## What works in this first version
- Farmer and worker registration and login
- Farmer posts work with village, date, wage and number of workers
- Workers turn availability on/off and list skills and expected wage
- Farmers browse available workers; workers browse open jobs
- Requests, farmer accept/decline, job closing
- Phone call links
- Demo session stays signed in on that browser/device until logout
- PWA install support

## Important MVP limitation
This demo stores accounts, passwords, jobs and requests in browser local storage. Passwords are not securely authenticated or shared; data stays on that device/browser, and different phones will not see one another's posts. Never use real or reused passwords, real personal data, or rely on this for bookings until a secure shared backend is connected.

## Run in VS Code
1. Extract the ZIP.
2. Open the `shetimitra` folder in VS Code.
3. Install the VS Code extension **Live Server**.
4. Right-click `index.html` → **Open with Live Server**.
5. Test farmer account: create a new account with role Farmer.
6. Open an incognito window or another browser to create a Worker account. Note: localStorage is separate by browser, so this is only a UI/demo test. For same-browser role testing, log out and create another account.
7. On Android, open the hosted HTTPS URL in Chrome → menu ⋮ → **Install app** or **Add to Home screen**.

## Live demo
The app is hosted on GitHub Pages at https://taraleshyam8788-ai.github.io/shetimitra/. HTTPS is enabled. Commits pushed to the `main` branch are published automatically.

## Local demo manager
The browser-local management dashboard is available at https://taraleshyam8788-ai.github.io/shetimitra/admin.html. It can filter farmers and workers, change worker availability, close/reopen jobs, and review requests. Changes sync between app/dashboard tabs in the same browser. It has no admin authentication and only manages local browser data; do not use it for real accounts or personal information.

## Before real village-wide use: connect a shared backend
Use Supabase free tier:
1. Create a project at https://supabase.com.
2. In SQL Editor, run `supabase/schema.sql`.
3. In Project Settings → API, copy Project URL and anon/public key.
4. Add the Supabase JS client and replace the localStorage data layer with database queries.
5. Enable Row Level Security (RLS). Never put the `service_role` key in frontend code.
6. Use Supabase Auth with a proper password or phone OTP. Do not use a 4-digit PIN as the only remote credential. Do not store plain PINs/passwords in a database.
7. Test with two separate phones before launch.

## Suggested first pilot
- One village and 10–20 consenting users
- Verify phone numbers and village names manually
- Agree wage, working hours, transport, meals and cancellation terms before confirming work
- Add report/block and admin moderation before expanding
