# Expense API

A RESTful Expense Management API built with **Node.js, Express.js, and MongoDB**. This API allows users to create, read, update, delete, and search expense records.

## Features

- Create a new expense
- Get all expenses
- Get a single expense by ID
- Update an existing expense
- Delete an expense
- Search expenses by name
- Store data in MongoDB
- RESTful API architecture

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

## Project Structure

```text
Expense api/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── expenseController.js
│
├── models/
│   └── expenseModel.js
│
├── routes/
│   └── expenseRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── app.js
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/mominawaseem18/expense-api.git
```

2. Open the project folder:

```bash
cd expense-api
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own.

5. Start the server:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get all expenses |
| GET | `/expenses/:id` | Get expense by ID |
| POST | `/expenses` | Create an expense |
| PUT | `/expenses/:id` | Update an expense |
| DELETE | `/expenses/:id` | Delete an expense |

## Example Expense Data

```json
{
  "title": "Shopping",
  "amount": 2500,
  "category": "Personal",
  "type": "expense"
}
```

## Testing

You can test the API endpoints using **Postman**.

## Author

**Momina Waseem**

GitHub: https://github.com/mominawaseem18

---

⭐ If you find this project useful, feel free to star the repository!
