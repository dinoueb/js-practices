import timers from "timers/promises";
import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

// エラーなし
db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
  () => {
    db.get(
      "INSERT INTO books (title) VALUES (?) RETURNING id",
      "callback",
      (err, row) => {
        console.log(row.id);
        db.get("SELECT * FROM books WHERE id = ?", row.id, (err, row) => {
          console.log(row);
          db.run("DROP TABLE books");
        });
      },
    );
  },
);

await timers.setTimeout(100);

// エラーあり
db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)",
  () => {
    db.get("INSERT INTO books (title) VALUES (?) RETURNING id", null, (err) => {
      console.error(err.message);
      db.get("SELECT author FROM books", (err) => {
        console.error(err.message);
        db.run("DROP TABLE books");
      });
    });
  },
);
