import timers from "timers/promises";
import sqlite3 from "sqlite3";

import { DatabaseWrapper } from "./databaseWrapper.js";

const db = new DatabaseWrapper(new sqlite3.Database(":memory:"));

// エラーなし
(async () => {
  await db.run(
    "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
  );

  const insertedRow = await db.get(
    "INSERT INTO books (title) VALUES (?) RETURNING id",
    "async",
  );
  console.log(insertedRow.id);

  const selectedrow = await db.get(
    "SELECT * FROM books WHERE id = ?",
    insertedRow.id,
  );
  console.log(selectedrow);

  await db.run("DROP TABLE books");
})();

await timers.setTimeout(100);

// エラーあり
(async () => {
  await db.run(
    "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
  );

  try {
    await db.get("INSERT INTO books (title) VALUES (?) RETURNING id", null);
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT") {
      console.error(err.message);
    } else {
      throw err;
    }
  }

  try {
    await db.get("SELECT author FROM books");
  } catch (err) {
    if (err.code === "SQLITE_ERROR") {
      console.error(err.message);
    } else {
      throw err;
    }
  }

  await db.run("DROP TABLE books");
})();
