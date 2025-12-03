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



const username = prompt('What is your name? ');

console.log(`Your name is ${username}`);
