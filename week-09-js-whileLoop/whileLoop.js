
// Starting inventory of Hearts
let currentInventory = 2;

// Desired inventory of Hearts
let targetInventory = 10;

// Display a message before restocking
console.log("Restocking Heart...");

// While loop: continue while inventory is less than the target
while (currentInventory < targetInventory) {

    // Increase inventory by 1 Heart
    currentInventory++;

    // Display the updated inventory
    console.log(currentInventory + "❤️");
}

// Display a completion message after the loop
console.log("Inventory restocking complete! ❤️");
