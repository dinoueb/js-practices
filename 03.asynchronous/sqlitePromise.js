export { run, get };

import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const parseParamsAndFunction = (args) => {
  return typeof args.at(-1) === "function"
    ? [args.slice(0, -1), args.at(-1)]
    : [args, null];
};

const run = (sql, ...args) => {
  return new Promise((resolve, reject) => {
    const [params, callbackFn] = parseParamsAndFunction(args);

    db.run(sql, params, function (err) {
      if (callbackFn) {
        callbackFn(err, this);
      } else {
        if (err) {
          reject(err);
        } else {
          resolve(this);
        }
      }
    });
  });
};

const get = (sql, ...args) => {
  return new Promise((resolve, reject) => {
    const [params, callbackFn] = parseParamsAndFunction(args);

    db.get(sql, params, (err, row) => {
      if (callbackFn) {
        callbackFn(err, row);
      } else {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      }
    });
  });
};
