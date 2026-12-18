# Personal Expense Tracker (CLI)

Build a small command-line app with JavaScript and Node.js to record income and expenses.

## Requirements

- Install [Node.js](https://nodejs.org/).
- Open this project folder in your terminal.

## Run the app

```bash
npm start
```

## Features to build

1. Add an income or expense.
2. List all transactions.
3. Show total income, total expenses, and current balance.
4. Search transactions by description.
5. Filter transactions by category.
6. Delete a transaction using its ID.
7. Validate user input.
8. Save transactions to `data/transactions.json` and load them when the app starts.

## Suggested transaction format

```js
{
  id: 1,
  type: "expense", // or "income"
  description: "Groceries",
  amount: 450,
  category: "Food",
  date: "2026-12-14"
}
```

## Project structure

```text
expense-tracker/
├── data/
│   └── transactions.json
├── src/
│   ├── index.js
│   ├── transactions.js
│   ├── statistics.js
│   └── storage.js
├── package.json
└── README.md
```

## Suggested order

- Start with the menu and adding/listing transactions.
- Add calculations and search/filter features.
- Add deletion and input validation.
- Finish by saving and loading data from JSON.

## Rules

- Use vanilla JavaScript and Node.js built-in modules only.
- Do not use a database or frontend framework.
- Keep each file focused on one responsibility.
- Try array methods such as `filter()`, `find()`, and `reduce()`.

## Completion checklist

- [ ] Add income
- [ ] Add expense
- [ ] List transactions
- [ ] Calculate balance and totals
- [ ] Search by description
- [ ] Filter by category
- [ ] Delete by ID
- [ ] Validate input
- [ ] Persist data between runs
