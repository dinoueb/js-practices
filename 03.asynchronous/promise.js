import timers from "timers/promises";
import { run, get } from "./sqlitePromise.js";

// エラーなし
run("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)")
  .then(() =>
    get("INSERT INTO books (title) VALUES (?) RETURNING id", "promise"),
  )
  .then((row) => {
    console.log(row.id);
    return get("SELECT * FROM books WHERE id = ?", row.id);
  })
  .then((row) => {
    console.log(row);
    run("DROP TABLE books");
  });

await timers.setTimeout(100);

// エラーあり
run("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL UNIQUE)")
  .then(() => get("INSERT INTO books (title) VALUES (?) RETURNING id", null))
  .catch((err) => {
    console.error(err.message);
    return get("SELECT author FROM books");
  })
  .catch((err) => {
    console.error(err.message);
    run("DROP TABLE books");
  });
