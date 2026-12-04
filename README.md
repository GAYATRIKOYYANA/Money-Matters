# 💰 Money Matters – Personal Finance Management

A responsive personal finance management application built using **React.js, JavaScript, HTML, and CSS**. Money Matters helps users manage their income, expenses, and transactions through a simple and user-friendly dashboard.

## Live Link : money-matters-y8ru-pavqh5yqr-gayatri-180c.vercel.app
## 🚀 Features

- **Dashboard:** View total credit, debit, and account balance.
- **Transaction Management:** Add, edit, and delete transactions.
- **Transaction History:** View all financial transactions.
- **Filters:** Filter transactions by All, Debit, and Credit.
- **Charts:** Visual representation of income and expenses.
- **Profile:** View user profile information.
- **Authentication:** Login page and protected routes.
- **Responsive Design:** Supports desktop and mobile screens.
- **API Integration:** API service layer for backend communication.
- **Demo Mode:** Test application features using sample data.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Chart.js
- Lucide React
- REST API
- Vite
- Git and GitHub

## 📂 Project Structure

```text
Money-Matters/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TransactionModal.jsx
│   │   └── TransactionTable.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   └── demoData.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Profile.jsx
│   │   └── Transactions.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── config.js
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/GAYATRIKOYYANA/Money-Matters.git
```

### 2. Navigate to the project directory

```bash
cd Money-Matters
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file using `.env.example`.

```env
VITE_DEMO_MODE=true
VITE_API_BASE_URL=https://your-api-base-url.example.com
```

### 5. Start the development server

```bash
npm run dev
```

Open the localhost URL displayed in your terminal.

## 🧪 Demo Mode

The application includes demo mode for testing.

- Enter any non-empty email address.
- Enter any non-empty password.
- Explore the dashboard and transaction management features.

Demo mode stores transaction information in browser localStorage. It does not provide real backend authentication.

## 🔗 GitHub Repository

[Money Matters – GitHub Repository](https://github.com/GAYATRIKOYYANA/Money-Matters)

## 📌 Future Improvements

- Connect real backend authentication.
- Integrate the assignment REST APIs.
- Add advanced transaction search.
- Add monthly and yearly financial reports.
- Improve financial analytics and visualizations.

## 👩‍💻 Author

**Gayatri Koyyana**

GitHub: [GAYATRIKOYYANA](https://github.com/GAYATRIKOYYANA)

---

⭐ If you find this project useful, feel free to explore the repository!
