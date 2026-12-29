const express = require("express");
const router = express.Router();

const {
  getAllExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
} = require("../Controllers/expensecontrollers.js");

// Check functions
console.log({
  getAllExpenses: typeof getAllExpenses,
  getExpense: typeof getExpense,
  createExpense: typeof createExpense,
  updateExpense: typeof updateExpense,
  deleteExpense: typeof deleteExpense,
});

router.get("/", getAllExpenses);
router.get("/:id", getExpense);
router.post("/", createExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
