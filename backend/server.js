const express = require("express");
const Database = require("better-sqlite3");
const cors = require("cors");
const calculateRollResult = require("./utils");

const app = express();
const db = new Database("game.db");

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

db.exec(
  "CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY AUTOINCREMENT, value REAL NOT NULL, type TEXT NOT NULL)"
);

app.post("/init", (req, res) => {
  try {
    const row = db.prepare("SELECT COUNT(*) as count FROM transactions").get();

    if (row.count === 0) {
      db.prepare("INSERT INTO transactions (value, type) VALUES (?, ?)").run(
        100,
        "Bonus"
      );
      return res.json({
        balance: 100,
      });
    }

    const { total } = db
      .prepare("SELECT SUM(value) as total FROM transactions")
      .get();
    res.json({
      message: "Data loaded",
      balance: total || 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/balance", (req, res) => {
  const { total } = db
    .prepare("SELECT SUM(value) as total FROM transactions")
    .get();
  res.json(total);
});

app.post("/transaction", (req, res) => {
  const { value, type } = req.body;

  const { total } = db
    .prepare("SELECT SUM(value) as total FROM transactions")
    .get();

  if (value > total) {
    res.status(400).json({ error: "Not enough balance" });
  }

  db.prepare("INSERT INTO transactions (value, type) VALUES (?, ?)").run(
    value,
    type
  );

  res.json({ message: "Transaction has added" });
});

app.post("/roll", (req, res) => {
  const { value } = req.body;

  if (!value || value <= 0) {
    return res.status(400).json({ error: "Invalid bet amount" });
  }

  const runRoll = db.transaction(() => {
    const { total } = db
      .prepare("SELECT SUM(value) as total FROM transactions")
      .get();

    if (total < value) {
      throw new Error("NOT_ENOUGH_BALANCE");
    }

    const dice = new Array(5)
      .fill(0)
      .map(() => Math.floor(Math.random() * 6) + 1);
    const rollResult = calculateRollResult(dice);
    const winAmount = rollResult.multiplier * value;

    db.prepare("INSERT INTO transactions (value, type) VALUES (?, ?)").run(
      -value,
      "Bet"
    );

    if (winAmount > 0) {
      db.prepare("INSERT INTO transactions (value, type) VALUES (?, ?)").run(
        winAmount,
        "Win"
      );
    }

    const { newBalance } = db
      .prepare("SELECT SUM(value) as newBalance FROM transactions")
      .get();

    return { dice, combination: rollResult.name, winAmount, newBalance };
  });

  try {
    const result = runRoll();
    res.json(result);
  } catch (err) {
    if (err.message === "NOT_ENOUGH_BALANCE") {
      res.status(400).json({ error: "Insufficient funds" });
    } else {
      res.status(500).json({ error: "Server error during roll" });
    }
  }
});

app.listen(3000, () => {
  console.log("Server has launched");
});
