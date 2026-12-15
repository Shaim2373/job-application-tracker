# Pennywise — Personal Finance & Expense Tracker

A responsive, local-first finance dashboard built with React 18, TypeScript, Vite, and Lucide icons.

## Features
- Record income and expenses with amount, date, category, and notes
- Edit and delete transactions
- Monthly income, expenses, and net-balance summary
- Filter records by month and transaction type
- Search descriptions, categories, and notes
- Export currently filtered transactions to CSV
- Validate descriptions and positive numeric amounts
- Persist data automatically in browser localStorage
- Responsive desktop and mobile layout

## Run locally
Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Currency
The interface formats values as USD by default. Change the currency in the `money` formatter in `src/App.tsx` for another locale. This application does not connect to a bank.

## Privacy
Transactions stay in the current browser's local storage. No account or server sync is included.

## Stack
React 18 · TypeScript 5 · Vite 5 · Lucide React

## License
MIT