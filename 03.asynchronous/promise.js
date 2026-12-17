import timers from "timers/promises";
import sqlite3 from "sqlite3";

import { DatabaseWrapper } from "./databaseWrapper.js";

const db = new DatabaseWrapper(new sqlite3.Database(":memory:"));

// エラーなし
db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
)
  .then(() =>
    db.get("INSERT INTO books (title) VALUES (?) RETURNING id", "promise"),
  )
  .then((row) => {
    console.log(row.id);
    return db.get("SELECT * FROM books WHERE id = ?", row.id);
  })
  .then((row) => {
    console.log(row);
    return db.run("DROP TABLE books");
  });

await timers.setTimeout(100);

// エラーあり
db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
)
  .then(() => db.get("INSERT INTO books (title) VALUES (?) RETURNING id", null))
  .catch((err) => {
    console.error(err.message);
    return db.get("SELECT author FROM books");
  })
  .catch((err) => {
    console.error(err.message);
    return db.run("DROP TABLE books");
  });
