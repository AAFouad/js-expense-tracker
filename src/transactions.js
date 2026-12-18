// Keep transaction-related operations in this file.

// Suggested transaction shape:
// {
//   id: 1,
//   type: "expense", // "income" or "expense"
//   description: "Groceries",
//   amount: 450,
//   category: "Food",
//   date: "2026-12-14"
// }

export function addTransaction(transactions, transaction) {
  // TODO: Add a new transaction and return the updated array.
  const id = transactions.length > 0 ? transactions[transactions.length - 1].id + 1 : 1;
  return [...transactions, { id, ...transaction }];
}

export function deleteTransaction(transactions, id) {
  // TODO: Return an array without the transaction matching id.
  return transactions.filter((t) => t.id !== id);
}

export function searchTransactions(transactions, searchText) {
  // TODO: Search descriptions (case-insensitively).
  const query = searchText.toLowerCase();
  return transactions.filter((t) => t.description.toLowerCase().includes(query));
}

export function filterByCategory(transactions, category) {
  // TODO: Return transactions matching the category.
  const target = category.toLowerCase();
  return transactions.filter((t) => t.category.toLowerCase() === target);
}
