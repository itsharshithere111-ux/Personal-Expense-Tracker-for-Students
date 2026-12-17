# StudentSpend — Personal Expense Tracker for Students

StudentSpend is a responsive student finance dashboard built with React. It keeps transactions, budgets, and savings goals in the browser with LocalStorage, so your entries remain after a refresh without requiring an account or backend. Framer Motion provides short, reduced-motion-aware transitions between screens and for key interface changes.

The project uses React, JavaScript, HTML, CSS, Vite, Chart.js, Framer Motion, and LocalStorage.

## Run in VS Code

1. Install Node.js 18 or newer.
2. Open this folder in VS Code and open the integrated terminal.
3. Run `npm install`.
4. Run `npm run dev`, then open the local URL printed by Vite.
5. To verify a production build, run `npm run build`.

The first launch includes sample transactions and savings goals. Use **Add transaction** to record pocket money, scholarship, part-time income, or an expense. Data is saved automatically in this browser.

## Features

- Dashboard with balance, monthly income and expenses, budget remaining, recent transactions, and category spending chart.
- Add, edit, delete, search, filter, sort, and CSV-export transactions.
- Monthly and category budgets with progress indicators and over-limit warnings.
- Six-month income/expense comparison and category analytics.
- Create savings goals and record contributions toward them.
- Daily spending guidance, rotating saving tips, monthly report, and light/dark theme.
- Responsive sidebar navigation and mobile layouts.

## Project structure

```text
src/
  assets/       Brand artwork
  components/   Vertical animated PillNav, stat card, and transaction form
  pages/        Dashboard, transactions, budgets, goals, and analytics views
  styles/       Shared responsive styles and theme variables
  utils/        Finance calculations, categories, demo data, and LocalStorage
  App.jsx       App state, navigation, persistence, and feature handlers
  main.jsx      React entry point
```

## How it works

`App.jsx` owns transactions, budgets, goals, and theme state. The storage helpers initialize realistic demo data on first launch and persist updates to LocalStorage. Finance helpers calculate monthly totals and format Indian Rupees. Chart.js renders the dashboard doughnut and the analytics charts.

## College demonstration

1. Show the dashboard and explain how balance is calculated from this month's income minus expenses.
2. Add a sample expense and income, then point out the updated cards and chart.
3. Edit/delete a transaction and demonstrate searching, category/date filtering, amount sorting, and CSV export.
4. Change a category or monthly budget to show the progress bars and threshold warning.
5. Create a savings goal, add a contribution, and describe the remaining target.
6. Toggle the theme, refresh the page to demonstrate persistence, and open the analytics report.

All records are stored locally in the browser; clearing site data resets the demo.
