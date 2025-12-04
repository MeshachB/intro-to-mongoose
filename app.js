require('dotenv').config();
const mongoose = require('mongoose');
const prompt = require('prompt-sync')();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

function mainMenu() {
  console.log(`
Welcome to the CRM!

What would you like to do?

  1. Create a customer
  2. View all customers
  3. Update a customer
  4. Delete a customer
  5. Quit
  `); 

  const choice = prompt("Choose an option");
  return choice.trim();
} 

  // create functionality 

async function createCustomer() {
  const name = prompt("Customer name: ");
  const age = prompt("Customer age: ");

  const customer = await Customer.create({name, age });
  console.log("Created:", customer);
} 

// read functionaity 

async function  viewCustomers() {
  const customers = await Customer.find();
  customers.forEach(c => {
  console.log(`id: ${c.id} -- Name: ${c.name}, Age: ${c.age}`)  
  });
} 

// update functionality 
 
async function updateCustomer(){
  console.log("Current customers");
  await viewCustomers();

  const id = prompt(" Enter Customer Id to update:") 
  const name = prompt("New name: ");
  const age = prompt("New age: ") 

  const updated = await Customers.findByIdAndUpdate(id, {name, age}, {new: true });

  if (!updated) {
    console.log("No customer found with that ID.");
  } else {

    console.log(" Customer Updated:", updated);
  }
}

// delete functionality

async function deleteCustomer() {
  console.log("Below is a list of customers:\n");
  await viewCustomers();

  const id = prompt("Enter the id of the customer to delete: ");

  
  const deleted = await Customer.findByIdAndDelete(id);

  if (!deleted) {
    console.log("No customer found with that ID.");
  } else {
    console.log("Customer deleted.");
  }
}



const username = prompt('What is your name? ');

console.log(`Your name is ${username}`);


// run crm 

async function runCRM() {
  let running = true;

  while (running) {
    const choice = mainMenu();

    if (choice === "1") {
      await createCustomer();
    } else if (choice === "2") {
      await viewCustomers();
    } else if (choice === "3") {
      await updateCustomer();
    } else if (choice === "4") {
      await deleteCustomer();
    } else if (choice === "5") {
      console.log("\nExiting...");
      running = false;
      await mongoose.connection.close();
      process.exit(0);
    } else {
      console.log("\nInvalid option. Try again.\n");
    }
  }
}

runCRM();