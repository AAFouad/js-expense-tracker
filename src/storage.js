// Use Node.js built-in file-system and path modules here.
// Suggested data file: data/transactions.json
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DATA_FILE = path.join("data", "transactions.json");

export async function loadTransactions() {
  // TODO: Read and parse the JSON file.
  // If the file does not exist yet, return an empty array.
  try {
    const data = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

export async function saveTransactions(transactions) {
  // TODO: Create the data directory if needed, then write JSON.
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(transactions, null, 2));
}
