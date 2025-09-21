Payment Tracker Pro
Payment Tracker Pro is a responsive Progressive Web App (PWA) built with Vite, Tailwind CSS, and JavaScript/TypeScript for tracking personal payments such as PG rent, mess bills, and other expenses. It features a modern UI with glassmorphism design, dark/light mode, persistent offline storage using localStorage and IndexedDB, and optional Firebase sync for cross-device backups. Deploy it for free on Vercel and access it on laptops or mobiles like a native app.
Features

Payment Tracking: Add, view, edit, or delete entries for categories: PG Rent, Mess, Other.

Includes payment date, amount, screenshot upload (compressed), notes, and paid status.


Intuitive UI: Glassmorphism cards, smooth animations, responsive layouts for desktop and mobile.
Data Persistence: Stores data indefinitely in the browser with localStorage (primary) and IndexedDB (for larger datasets).
Backup & Sync:

Auto-backups, export to JSON/CSV.
Import from JSON for data restoration.
Optional Firebase Firestore sync (free tier) with Google authentication for cloud backups.


Advanced Tools:

Dashboard with search, filters, category tabs, and spending charts (using Chart.js).
Browser notifications for payment reminders.
PWA support for offline use and home screen installation.


Accessibility & Performance: ARIA labels, keyboard navigation, lazy-loading, and optimized for low storage usage.
Zero-Cost: Free to develop, deploy, and scale with Vercel and Firebase free tiers.

Tech Stack

Build Tool: Vite
Styling: Tailwind CSS with PostCSS
Language: JavaScript/TypeScript
Storage: localStorage, IndexedDB
Charts: Chart.js
PWA: Manifest and Service Worker
Linting: ESLint

Prerequisites

Node.js (v18 or higher) and npm/yarn/pnpm for development.
A modern browser for running the app.
(Optional) Firebase account for cloud sync.

Installation & Local Development

Clone the Repository:
bashgit clone https://github.com/karanyeole/payment-tracker-app.git
cd payment-tracker-app

Install Dependencies:
bashnpm install

Run Development Server:
bashnpm run dev

Open http://localhost:5173 in your browser.


Build for Production:
bashnpm run build

Output is in the dist folder.


(Optional) Firebase Setup:

Create a Firebase project at console.firebase.google.com.
Enable Firestore and Authentication (Google).
Add your Firebase config to src/firebase.js (or equivalent file; create if needed).
Example config:
jsexport const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  // ... other keys
};




Deployment (Free with Vercel)

Push to GitHub:

Ensure your repo is up-to-date.


Deploy to Vercel:

Sign up at vercel.com (free, no card needed).
Import your GitHub repo.
Set framework preset to "Vite".
Deploy—get a URL like payment-tracker-app.vercel.app.


PWA Installation:

Visit the deployed URL.
Install via browser (Chrome: "Add to Home Screen").



Usage

Access the App:

Open the local dev server or deployed URL.
Install as PWA for offline access.


Adding Payments:

Click "+" to open the form.
Select category, enter details, upload screenshot.
Submit—data saves to browser storage.


Managing Data:

View entries on dashboard.
Edit/delete via card clicks.
Export/Import in settings.


Sync & Backups:

Enable Firebase sync for cloud storage.
Export JSON/CSV regularly to avoid data loss.



Data Persistence Notes

Data is stored in your browser and persists across sessions.
Use exports or Firebase to backup before clearing browser data.
For cross-device use, sync with Firebase or transfer via JSON import.

Contributing

Fork the repo.
Create a branch: git checkout -b feature-branch.
Commit: git commit -m "Add feature".
Push: git push origin feature-branch.
Open a Pull Request.

License
MIT License. See LICENSE for details (add if not present).
