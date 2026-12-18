// Put calculations and summaries in this file.

export function calculateTotalIncome(transactions) {
  // TODO: Use reduce() to sum income transactions.
  return transactions.reduce((total, t) => (t.type === "income" ? total + t.amount : total), 0);
}

export function calculateTotalExpenses(transactions) {
  // TODO: Use reduce() to sum expense transactions.
  return transactions.reduce((total, t) => (t.type === "expense" ? total + t.amount : total), 0);
}

export function calculateBalance(transactions) {
  // TODO: Income minus expenses.
  return calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);
}
