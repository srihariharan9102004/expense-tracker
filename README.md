# Expense Tracker

React + Vite expense tracker with React Router (Phase 4), Redux Toolkit (Phase 7), form validation + Tailwind CSS (Phase 6), an API (json-server) and a small AI
assistant (bottom right) that runs on a model trained from scratch.

## Run it (two terminals)
```bash
npm install
npm run server     # terminal 1: API on http://localhost:3001  (data is in db.json)
npm run dev        # terminal 2: app on http://localhost:5173
```
The API address is in the `.env` file (`VITE_API_URL`).

## Pages
| URL | Page file | What it shows |
|---|---|---|
| `/` | `pages/Home.jsx` | summary cards + 3 recent transactions |
| `/transactions` | `pages/Transactions.jsx` | full list with category filter |
| `/transactions/:id` | `pages/TransactionDetail.jsx` | one transaction (fetched by id) |
| `/reports` | `pages/Reports.jsx` | totals and spending for each category |
| `/add` | `pages/AddTransaction.jsx` | add form, then goes to the list |
| anything else | `pages/NotFound.jsx` | 404 page |

## Redux Toolkit (Phase 7)
The shared state lives in one Redux store (`src/store/store.js`).

| File | What it does |
|---|---|
| `store/store.js` | `configureStore` with two slices. Saves the filters to localStorage when they change. |
| `features/transactions/transactionsSlice.js` | The list, `status` (idle / loading / succeeded / failed), `error`, and the thunks `fetchTransactions`, `addTransaction`, `deleteTransaction` (they call json-server). |
| `features/transactions/transactionsSelectors.js` | `selectTotals`, `selectCategoryTotals`, `selectFilteredTransactions`, `selectMonthlyTotals` and small selectors. |
| `features/filters/filtersSlice.js` | The selected category and type: `setCategory`, `setType`, `clearFilters`. |
| `hooks/useLocalStorage.js` | A helper hook (kept for later use). |

Pages read data with `useSelector` and change it with `useDispatch`. Form fields and form errors stay in local `useState`.
Install the Redux DevTools browser extension to see the actions, for example `transactions/addTransaction/pending`.

## Form validation (Phase 6)
`src/validate.js` has `validate(form)`, which returns an object with one message per wrong field.
`TransactionForm` keeps `form` and `errors` in state, checks the form on submit and when a field
is left (onBlur), and only calls the API when `errors` is empty.

| Field | Rule |
|---|---|
| Title | required, at least 3 characters (trimmed) |
| Amount | more than 0, up to 10,00,000, at most 2 decimal places |
| Type | Income or Expense must be chosen |
| Category | required; Salary only with Income |
| Date | required, not in the future |

Bonus: a warning "This will make your balance negative" shows when an expense is bigger than the balance.

## Tailwind
Styling is Tailwind only. `src/index.css` imports Tailwind and holds the design colours in an
`@theme` block (so we write `bg-brand`, `text-income`, `rounded-card` instead of copying hex codes).

## Train the AI
```bash
cd ai
pip install numpy
python train.py
```
Read `ai/AI_GUIDE.md` to learn how it works.

## Try in the chat box
spent 500 on pizza | got 20000 salary | delete lunch | highest spend | lowest spend |
how much money is used? | what is my balance | show food | show all

## TypeScript practice
Small practice files are in `typescript-practice/` (see the README inside that folder).
