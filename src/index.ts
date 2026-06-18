// using Node's built-in readline to ask questions in the console terminal
import * as readline from "readline";
import { stdin as input, stdout as output } from "process";

//Data Structurs
class InventoryItem {
  constructor(
    public id: number,
    public name: string,
    public quantity: number,
  ) {}
}

// Inventory Database (Array holding our data)
const inventory: InventoryItem[] = [
  new InventoryItem(1, "Laptop", 10),
  new InventoryItem(2, "Printer", 5),
  new InventoryItem(3, "Keyboard", 20),
];

// Features

// Display all items
function displayItems(): void {
  console.log("\n--- CURRENT INVENTORY ---");
  if (inventory.length === 0) {
    console.log("(Inventory is empty)");
  } else {
    // loops through every item one by one
    inventory.forEach((item) => {
      console.log(
        `ID: ${item.id} | Name: ${item.name} | Qty: ${item.quantity}`,
      );
    });
  }
  console.log("-------------------------\n");
}

// Add a brand new item
function addItem(name: string, quantity: number): void {
  // Find the highest ID current in the system, then add 1 to it
  const nextId =
    inventory.length > 0 ? Math.max(...inventory.map((i) => i.id)) + 1 : 1;

  const newItem = new InventoryItem(nextId, name, quantity);
  inventory.push(newItem);
  console.log(`\nAdded: ${name} (ID assigned: ${nextId})`);
}

// Update name and quantity of an item using its ID
function updateItem(id: number, newName: string, newQuantity: number): void {
  const item = inventory.find((i) => i.id === id);

  if (item) {
    item.name = newName;
    item.quantity = newQuantity;
    console.log(`\nSuccessfully updated item ${id}`);
  } else {
    console.log(`\nError: ID ${id} not found.`);
  }
}

// Delete an item from the array
function deleteItem(id: number): void {
  const index = inventory.findIndex((i) => i.id === id);

  if (index !== -1) {
    inventory.splice(index, 1); // Splice removes the item at that position
    console.log(`\nDeleted item ${id}`);
  } else {
    console.log(`\nError: ID ${id} not found.`);
  }
}

// Menu
async function main() {
  // Setup the input reader
  const rl = readline.createInterface({ input, output });

  // This helper turns standard callback questions into clean promise-based async/await text
  const askQuestion = (query: string): Promise<string> => {
    return new Promise((resolve) => rl.question(query, resolve));
  };

  let keepsRunning = true;

  console.log("=========================================");
  console.log("  Welcome to Inventory Management CLI!   ");
  console.log("=========================================");

  while (keepsRunning) {
    console.log("1. View Inventory");
    console.log("2. Add Item");
    console.log("3. Update Item");
    console.log("4. Delete Item");
    console.log("5. Exit Program");

    const choice = await askQuestion("\nChoose a number (1-5): ");

    switch (choice.trim()) {
      case "1":
        displayItems();
        break;

      case "2":
        const name = await askQuestion("Enter item name: ");
        const qtyString = await askQuestion("Enter quantity: ");
        addItem(name, parseInt(qtyString, 10)); // parseInt converts text to a number
        break;

      case "3":
        const idToUpdate = await askQuestion("Enter ID of item to update: ");
        const newName = await askQuestion("Enter new name: ");
        const newQtyString = await askQuestion("Enter new quantity: ");
        updateItem(
          parseInt(idToUpdate, 10),
          newName,
          parseInt(newQtyString, 10),
        );
        break;

      case "4":
        const idToDelete = await askQuestion("Enter ID of item to delete: ");
        deleteItem(parseInt(idToDelete, 10));
        break;

      case "5":
        console.log("\nGoodbye!");
        keepsRunning = false;
        break;

      default:
        console.log("\nInvalid selection. Choose 1 through 5.");
    }

    if (keepsRunning) {
      await askQuestion("\nPress [Enter] to continue back to menu...");
      console.clear(); // Clears terminal view for a fresh layout
    }
  }

  rl.close();
}

// Run the script
main();
