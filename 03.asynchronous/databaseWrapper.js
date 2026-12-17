export { DatabaseWrapper };

class DatabaseWrapper {
  #db;

  constructor(db) {
    this.#db = db;
  }

  run(sql, ...args) {
    return new Promise((resolve, reject) => {
      this.#db.run(sql, args, function (err) {
        if (err) {
          reject(err);
        } else {
          resolve(this);
        }
      });
    });
  }

  get(sql, ...args) {
    return new Promise((resolve, reject) => {
      this.#db.get(sql, args, (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }
}
