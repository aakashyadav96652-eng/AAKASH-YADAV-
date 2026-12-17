# Aakash: Online Career Guidance Portal for Underprivileged Students

CEP project. A free, simple website that gives career guidance in plain language, with voice search, read-aloud, a career quiz, student/admin login and an admin dashboard.

**Author:** [Your name] | **Class/College:** [Your class, college] | **Guide:** [Teacher name]

## Files

| File | Purpose |
|---|---|
| `index.html` | Main page structure (header, quiz, careers, survey, request form, admin dashboard, login dialog). |
| `styles.css` | All design: colours (CSS variables), layout, dark mode, mobile layout. |
| `app.js` | Main functionality: career data, search, voice search, quiz, read aloud, dark-mode toggle, request form, admin dashboard, login dialog. |
| `auth.js` | Login and registration (salted PBKDF2 password hashing, sessions, roles, lock-out). |
| `storage.js` | Saving student requests and CSV export. Everything goes through the `Store` object. |
| `README.md` | This documentation. |

Load order in `index.html`: `storage.js`, then `auth.js`, then `app.js`.

## How to run

1. Keep all files in one folder.
2. Open `index.html` in Google Chrome or Microsoft Edge.
3. Allow microphone access when asked (for voice search).
4. To publish for free, upload the folder to GitHub Pages or Netlify. Login needs `https` or `localhost`, which both give you.

## Features

- Voice search in English, Hindi and Marathi (Web Speech API).
- "Find my career" quiz (4 questions, 3 suggestions).
- 11 careers with steps and fee help, with a 🔊 Listen button.
- Stage picker (after Class 10, after Class 12, in college, passed out).
- Free help section (scholarships, free courses, loans) and a link to the Google Form survey.
- Student and admin login, registration and logout.
- Request form that saves the request and opens an email to the admin.
- Admin dashboard: total, bar graph by class, responsive table, CSV download, email report.
- CSV download for students (their own requests) and admin (all requests).
- Dark / light toggle and bigger-text button.

## Accounts and roles

- **Student:** anyone who registers. Can submit requests and see only their own.
- **Admin:** the account registered with the email set in `auth.js` (`ADMIN_EMAIL`, currently `aakashyadav96652@gmail.com`). Sees the dashboard with all requests.
- Login is kept for the browser tab only. Closing the tab logs the user out.

## Security: what it does and does not do

Does:
- Never stores passwords in plain text (salt + PBKDF2, SHA-256, 150,000 rounds).
- Checks email format and password strength.
- Locks login for one minute after five wrong attempts.
- Escapes all text shown on the page, to avoid script injection.

Does not (because there is no server):
- Accounts and requests are stored in `localStorage` on **one device and browser**. A student on another phone will not appear in your dashboard.
- Anyone with access to the device can open the browser developer tools and read or change the stored data. The admin role is decided in the browser, so it is not tamper-proof.
- Email cannot be sent automatically from a web page. After submitting, the student's email app opens and they must press Send.

This is fine for a demonstration and a college project. For real students' data, use a server (below).

## Going further: a real central database

Only `storage.js` (requests) and `auth.js` (accounts) touch data. To use a real backend, replace their function bodies and keep the same names (`Store.add`, `Store.all`, `Store.forUser`, `Store.remove`, `Auth.register`, `Auth.login`, `Auth.current`, `Auth.logout`).

Options for beginners:
1. **Firebase** (Authentication and Firestore): real login, a shared database, live updates for the admin.
2. **Supabase**: login plus a Postgres database with row-level security.
3. **Google Apps Script + Google Sheet**: a form or script that saves each request in a Sheet and emails the admin automatically, with charts in the Sheet.

## Testing checklist

| Test | Expected result |
|---|---|
| Register with a short password | Error message |
| Register, logout, login again | Works; header shows "Student: name" |
| Five wrong passwords | "Too many attempts" for one minute |
| Submit a request while logged out | Login dialog opens |
| Submit a request while logged in | Saved, appears in "Saved requests", email app opens |
| Register with the admin email | Header shows "Admin"; dashboard appears |
| Student account | No dashboard visible |
| Download CSV | A `.csv` file downloads and opens in Excel or Google Sheets |
| Dark-mode button | Theme switches and is remembered |
| Voice search (Chrome) | Spoken word filters the careers |

Unit-checked during development: registration, duplicate email, password rules, admin role, logout, wrong password, no plain-text password in storage, lock-out, saving, filtering by user, CSV quoting, deleting.

## Customising

- Admin email and Google Form link: `ADMIN_EMAIL` in `auth.js`, `MAIL` at the top of `app.js`, and the survey link in `index.html`.
- Careers: the `C` array in `app.js`.
- Colours: the variables at the top of `styles.css`.

## Limitations

- Scheme names and rules change every year. Students must confirm on official websites.
- Voice search needs Chrome or Edge and internet. Hindi and Marathi read-aloud depends on voices installed on the device.
- The portal gives information only and does not replace a trained counsellor.

## Tools and acknowledgement

Built with HTML, CSS and JavaScript, with help from Claude, an AI assistant by Anthropic. Follow your college's rules on mentioning AI tools in project work.
