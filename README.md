# Money Matters

A responsive React + Vite personal finance dashboard based on the supplied Money Matters assignment screens.

## Features

- Dashboard summary for credit and debit totals
- Recent transactions and debit/credit chart
- Transactions page with All, Debit and Credit filters
- Create, edit and delete transactions
- Profile page
- Login screen and protected application routes
- API service layer with bearer-token support
- Demo mode with localStorage persistence
- Loading, empty and error states
- Responsive desktop and mobile layout

## Requirements

- Node.js 18 or newer
- npm
- GitHub account

## Run locally

```bash
# 1. Extract the ZIP and open the project folder
cd MoneyMatters

# 2. Install dependencies
npm install

# 3. Create your local environment file
# Windows PowerShell:
Copy-Item .env.example .env
# macOS/Linux:
# cp .env.example .env

# 4. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Demo login

The project starts in demo mode (`VITE_DEMO_MODE=true`). Enter any non-empty email and password. Transactions are stored in your browser's localStorage, so add/edit/delete actions work without a backend.

## Connect the assignment API

The assignment brief links to a Postman collection but does not include the endpoint paths or request/response schemas in the brief. Do not assume the example route names below are guaranteed to match your API.

1. Open the Money Matters Postman collection linked in your assignment.
2. Check the exact login, profile, list transactions, create transaction, update transaction and delete transaction requests.
3. Update `API_ENDPOINTS` in `src/config.js` to match those exact paths.
4. Update the request body and response parsing in `src/services/api.js` if the collection uses different field names or response shapes.
5. Set your `.env` file:

```env
VITE_DEMO_MODE=false
VITE_API_BASE_URL=https://your-real-api-base-url
```

6. Restart the Vite server after changing `.env`.

The API service sends `Authorization: Bearer <token>` for authenticated requests. If your API expects a different header or token field, adjust `request()` and `login()` in `src/services/api.js`.

## Project structure

```text
MoneyMatters/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── config.js
    ├── styles.css
    ├── components/
    │   ├── Header.jsx
    │   ├── Sidebar.jsx
    │   ├── TransactionModal.jsx
    │   └── TransactionTable.jsx
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   └── demoData.js
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Login.jsx
    │   ├── Profile.jsx
    │   └── Transactions.jsx
    └── services/
        └── api.js
```

## Build for production

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## GitHub submission

```bash
git init
git add .
git commit -m "Build Money Matters finance dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/MoneyMatters.git
git push -u origin main
```

Make the repository public if required by the assignment. Record a Loom walkthrough under 5 minutes showing the dashboard, transaction filters, add/edit/delete flow, profile page, and a brief code overview.

## Notes

- Demo mode is intended for UI testing only; it is not real authentication.
- Before final submission, connect and test the exact assignment API endpoints from the supplied Postman collection.
- Never commit real API secrets, passwords, or private tokens to GitHub.
