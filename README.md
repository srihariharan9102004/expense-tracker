<div align="center">

# 💰 Expense Tracker

**Track Your income and expenses, see where your money goes, and ask a small AI assistant to do the work for you.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
Built step by step in **8 phases** of a React training, from a static page to a typed Redux app.
</div>
---
## Screenshots

### Desktop

<table>
  <tr>
    <td align="center"><b>Home</b><br><img src="docs/screenshots/home-desktop.png" alt="Home page with summary cards and recent transactions" width="480"></td>
    <td align="center"><b>Transactions</b><br><img src="docs/screenshots/transactions-desktop.png" alt="Transactions page with category and type filters" width="480"></td>
  </tr>
  <tr>
    <td align="center"><b>Add transaction (validation)</b><br><img src="docs/screenshots/add-validation-desktop.png" alt="Add form showing error messages under the fields" width="480"></td>
    <td align="center"><b>Reports</b><br><img src="docs/screenshots/reports-desktop.png" alt="Reports page with spending by category and monthly totals" width="480"></td>
  </tr>
  <tr>
    <td align="center"><b>Transaction detail</b><br><img src="docs/screenshots/detail-desktop.png" alt="Detail page of one transaction" width="480"></td>
    <td align="center"><b>AI assistant</b><br><img src="docs/screenshots/assistant-desktop.png" alt="Chat assistant answering questions about the expenses" width="480"></td>
  </tr>
</table>


---

## Features

- **Dashboard** with total income (green), total expense (red) and balance. The balance card turns red when it is negative.
- **Add transactions** with a validated form (clear error messages, red borders, and a warning when an expense is bigger than your balance).
- **Delete** a transaction, or open its **detail page** (it still works after a refresh).
- **Filter** by category and by type (income / expense). Your last filter is remembered.
- **Reports**: spending by category with bars, plus income / expense / balance for every month.
- **AI assistant** (bottom right) that understands sentences like *"spent 500 on pizza"*. The model is trained from scratch, with **no outside AI API**.
- **Mobile friendly**: a bottom tab bar on phones, and the layout adapts on every screen size.
- **Fully typed** with TypeScript, with all shared state in a Redux Toolkit store.

---

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, React Router 7 |
| Language | TypeScript (strict mode, no `any`) |
| State | Redux Toolkit (slices, async thunks, selectors) |
| Styling | Tailwind CSS 4 |
| Build | Vite 8 |
| Backend (fake API) | json-server, saving to `db.json` |
| AI assistant | A small neural network written with NumPy (training) and plain TypeScript (running in the browser) |
| Quality | oxlint, `tsc` type check |

---

## Getting started

### Prerequisites
- **Node.js** 20.19 or newer (22 recommended) and **npm**
- **Git**
- *(optional)* Python 3 with `numpy`, only if you want to retrain the AI assistant

### 1. Get the code
```bash
git clone https://github.com/srihariharan9102004/expense-tracker.git
cd expense-tracker
```

### 2. Install the packages
```bash
npm install
```

### 3. Check the `.env` file
The file is already in the project. It tells the app where the API is:
```
VITE_API_URL=http://localhost:3001
```

### 4. Start the app (you need two terminals)

| Terminal | Command | What it does |
|---|---|---|
| 1 | `npm run server` | Starts the API on **http://localhost:3001**. It reads and saves your data in `db.json`. |
| 2 | `npm run dev` | Starts the app on **http://localhost:5173**. |

Open **http://localhost:5173** in your browser. 🎉

> **Why two commands?** `npm run dev` only gives the browser the screens. A browser cannot save data to a file, so the transactions live in a small API server (`npm run server`). If the server is off, the app shows a red message: *"Could not load the transactions. Is the server running?"*

---
## How to use

1. **Home** shows your totals and the 3 latest transactions.
2. **Add** a transaction on the *Add* page. Choose *Income* or *Expense*, pick a category, and press **Add Transaction**. You are taken to the list.
3. **Transactions** lists everything. Use the **Category** and **Type** buttons to filter. Click a title to open its detail page, or press **X** to delete it.
4. **Reports** shows where your money goes, and the totals of each month.
5. **Ask AI** (bottom right) lets you type instead of clicking.


### Things you can tell the AI assistant

| You type | What happens |
|---|---|
| `spent 500 on pizza` | Adds an expense (category found by the model) |
| `got 20000 salary` | Adds income |
| `delete lunch` / `delete last transaction` | Deletes that transaction |
| `highest spend` / `lowest spend` | Shows your biggest or smallest expense |
| `how much money is used?` | Shows the percent of your income spent, with a warning at 90% |
| `what is my balance?` | Shows income, expense and balance |
| `show food` / `show all` | Filters the list |

---

## 🗂️ Project structure

```
expense-tracker/
├── db.json                    # the data (json-server saves here)
├── .env                       # API address
├── docs/screenshots/          # images used in this README
├── ai/                        # Python code that trains the assistant (optional)
└── src/
    ├── main.tsx               # starts the app: Router + Redux Provider
    ├── App.tsx                # loads the data once, defines the routes
    ├── api.ts                 # the only file that talks to the server
    ├── validate.ts            # form validation rules
    ├── data.ts, utils.ts      # fixed lists and helpers (formatCurrency ...)
    ├── types/                 # all TypeScript types
    ├── store/                 # store.ts (RootState, AppDispatch) and typed hooks
    ├── features/              # Redux slices and selectors
    │   ├── transactions/      #   transactionsSlice + selectors
    │   └── filters/           #   filtersSlice
    ├── hooks/                 # useLocalStorage
    ├── pages/                 # Home, Transactions, TransactionDetail, AddTransaction, Reports, NotFound
    ├── components/            # Header, SummaryCards, TransactionForm, FilterBar, AgentChat ...
    └── agent/                 # the AI assistant (model.json holds the trained numbers)
```

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app (development) |
| `npm run server` | Starts the API (json-server) on port 3001 |
| `npm run build` | Type checks, then builds the app (`tsc -b && vite build`) |
| `npm run preview` | Shows the built app |
| `npm run typecheck` | Checks the TypeScript types (should print nothing) |
| `npm run lint` | Runs oxlint (it also blocks `any` and `@ts-ignore`) |

---

## About the AI assistant

The assistant is a small neural network written **from scratch** (NumPy for training, plain TypeScript to run it in the browser). It works out *what you want* from your sentence. Simple rules then find the amount and the item, and the app does the action by dispatching the same Redux actions as the buttons.

To train it again:
```bash
cd ai
pip install numpy
python train.py        # saves src/agent/model.json
python chat_terminal.py
```
Read [`ai/AI_GUIDE.md`](ai/AI_GUIDE.md) to learn how it works step by step.

---

## Project journey: Phase 1 → Phase 8

| Phase | What I built / updated |
|---|---|
| **1. Static UI** | Built the whole layout with React components, props and CSS (header, summary cards, form, filters, 6 transactions), using only hardcoded data. |
| **2. useState & events** | Made it interactive with `useState`: add, delete and filter transactions, live totals with `reduce`, form checks, and a red balance card when negative. |
| **3. API & useEffect** | Replaced `data.js` with a real API (json-server) using `useEffect`, `async/await`, and loading, error and empty states, with all calls in `api.js`. |
| **4. React Router** | Split the app into pages (Home, Transactions, Detail, Add, 404) with `Link`, `NavLink`, `useParams` and `useNavigate`, and a detail page that works after refresh. |
| **5. Context & custom hooks** | Moved the shared state into `TransactionsContext`, added `useTotals` and `useLocalStorage` hooks, and created the Reports page. |
| **6. Validation & Tailwind** | Added a validated Add form (error messages, red borders, `onBlur`) and converted every CSS file to Tailwind, with a negative-balance warning. |
| **7. Redux Toolkit** | Replaced Context with a Redux store: `transactionsSlice` with async thunks, `filtersSlice`, selectors (including monthly totals) and Redux DevTools. |
| **8. TypeScript** | Converted the whole app to TypeScript with shared types, typed Redux hooks and a `formatCurrency` helper, with 0 type errors and a passing build. |

**Extras added on top of the phases:** a from-scratch AI assistant, a mobile-first layout with a bottom tab bar, and a type filter.

---

## DONE BY

**Srihariharan R** — [GitHub](https://github.com/srihariharan9102004)

Made while learning React, one phase at a time. ⭐ If you like the project, give it a star!
