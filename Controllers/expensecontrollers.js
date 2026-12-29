const Expense = require("../models/expensemodel.js");

const getAllExpenses = async (req, res) => {
  try {
    const filter = {};

    if (req.query.name) {
      filter.name = req.query.name;
    }

    const expenses = await Expense.find(filter);

    res.status(200).send(expenses);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const getExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).send("Expense not found");
    }

    res.send(expense);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const createExpense = async (req, res) => {
  try {
    const expense = await Expense.create(req.body);

    res.status(201).send("Data inserted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!expense) {
      return res.status(404).send("Expense not found");
    }

    res.status(200).send(expense);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).send("Expense not found");
    }

    res.status(200).send("Expense deleted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
};
module.exports = {
  getAllExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
};
