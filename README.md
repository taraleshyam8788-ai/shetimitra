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
The first version stores demo accounts, jobs and requests in the browser's local storage. Data is only on that device/browser; different phones will not see one another's posts. Do not use real personal data or rely on this for real bookings until a secure shared backend is connected. The demo password is stored locally and is NOT production-secure.

## Run in VS Code
1. Extract the ZIP.
2. Open the `shetimitra` folder in VS Code.
3. Install the VS Code extension **Live Server**.
4. Right-click `index.html` → **Open with Live Server**.
5. Test farmer account: create a new account with role Farmer.
6. Open an incognito window or another browser to create a Worker account. Note: localStorage is separate by browser, so this is only a UI/demo test. For same-browser role testing, log out and create another account.
7. On Android, open the hosted HTTPS URL in Chrome → menu ⋮ → **Install app** or **Add to Home screen**.

## Free hosting with GitHub Pages
1. Create a GitHub repository named `shetimitra`.
2. Upload all files from this folder to the repository root.
3. In GitHub: Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
4. Wait for the Pages URL, then open it on Android Chrome and install it.
5. HTTPS is provided by GitHub Pages.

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
