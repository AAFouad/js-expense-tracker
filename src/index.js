import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {
  addTransaction,
  deleteTransaction,
  searchTransactions,
  filterByCategory,
} from "./transactions.js";
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance,
} from "./statistics.js";
import { loadTransactions, saveTransactions } from "./storage.js";

const rl = createInterface({ input, output });

function showMenu() {
  console.log(`
===============================
       EXPENSE TRACKER
===============================
1. Add transaction
2. View all transactions
3. View balance and statistics
4. Search transactions
5. Filter by category
6. Delete transaction
0. Exit
`);
}

async function handleAddTransaction(transactions) {
  const type = (await rl.question("Type (income/expense): ")).trim().toLowerCase();
  if (type !== "income" && type !== "expense") {
    console.log("Invalid type. Please enter 'income' or 'expense'.");
    return transactions;
  }

  const description = (await rl.question("Description: ")).trim();
  if (!description) {
    console.log("Description cannot be empty.");
    return transactions;
  }

  const amount = Number((await rl.question("Amount: ")).trim());
  if (Number.isNaN(amount) || amount <= 0) {
    console.log("Amount must be a positive number.");
    return transactions;
  }

  const category = (await rl.question("Category: ")).trim();
  if (!category) {
    console.log("Category cannot be empty.");
    return transactions;
  }

  const dateInput = (await rl.question("Date (Enter for today): ")).trim();
  const date = dateInput || new Date().toISOString().slice(0, 10);

  const updated = addTransaction(transactions, {
    type,
    description,
    amount,
    category,
    date,
  });

  await saveTransactions(updated);
  console.log("Transaction added!");
  return updated;
}

function displayTransactions(transactions) {
  if (transactions.length === 0) {
    console.log("No transactions found.");
    return;
  }

  for (const t of transactions) {
    console.log(
      `[${t.id}] ${t.date} | ${t.type} | ${t.description} | ${t.amount} | ${t.category}`
    );
  }
}

async function main() {
  let transactions = await loadTransactions();
  let isRunning = true;

  while (isRunning) {
    showMenu();
    const choice = (await rl.question("Choose an option: ")).trim();

    switch (choice) {
      case "1":
        // console.log("TODO: Add a transaction");
        transactions = await handleAddTransaction(transactions);
        break;
      case "2":
        // console.log("TODO: Display all transactions");
        displayTransactions(transactions);
        break;
      case "3": {
        // console.log("TODO: Display income, expenses, and balance");
        const income = calculateTotalIncome(transactions);
        const expenses = calculateTotalExpenses(transactions);
        const balance = calculateBalance(transactions);
        console.log(`Total Income: ${income}`);
        console.log(`Total Expenses: ${expenses}`);
        console.log(`Current Balance: ${balance}`);
        break;
      }
      case "4": {
        // console.log("TODO: Search transactions");
        const searchText = (await rl.question("Search description: ")).trim();
        if (!searchText) {
          console.log("Search text cannot be empty.");
          break;
        }
        const results = searchTransactions(transactions, searchText);
        displayTransactions(results);
        break;
      }
      case "5": {
        // console.log("TODO: Filter transactions by category");
        const category = (await rl.question("Category: ")).trim();
        if (!category) {
          console.log("Category cannot be empty.");
          break;
        }
        const results = filterByCategory(transactions, category);
        displayTransactions(results);
        break;
      }
      case "6": {
        // console.log("TODO: Delete a transaction");
        const id = Number((await rl.question("Enter transaction ID to delete: ")).trim());
        if (!Number.isInteger(id) || id <= 0) {
          console.log("Invalid ID. Please enter a positive number.");
          break;
        }
        const existing = transactions.find((t) => t.id === id);

        if (!existing) {
          console.log("Transaction not found.");
        } else {
          transactions = deleteTransaction(transactions, id);
          await saveTransactions(transactions);
          console.log("Transaction deleted!");
        }
        break;
      }
      case "0":
        isRunning = false;
        console.log("Goodbye!");
        break;
      default:
        console.log("Invalid option. Please choose 0–6.");
    }
  }

  rl.close();
}

main().catch((error) => {
  console.error("Application error:", error);
  rl.close();
  process.exitCode = 1;
});
