export { run, get };

import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const run = (sql, ...args) => {
  return new Promise((resolve, reject) => {
    db.run(sql, args, function (err) {
      if (err) {
        reject(err);
      } else {
        resolve(this);
      }
    });
  });
};

const get = (sql, ...args) => {
  return new Promise((resolve, reject) => {
    db.get(sql, args, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};
