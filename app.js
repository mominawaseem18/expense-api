require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db.js");
const expenseRoute = require("./routes/expenseroutes.js");

console.log("Expense Route:", typeof expenseRoute);

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/expenses", expenseRoute);

// Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
