const connection = require("./../../database/connection.js");
const alterColumn = (req, res) => {
  connection.query(
    `ALTER TABLE suppliers MODIFY COLUMN supplierName VARCHAR(15)`,
    (err, results) => {
      if (err) {
        console.error("Error altering column:", err);
        res.status(500).send("Error altering column");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Column altered successfully");
    }
  );
};
const addSupplier = (req, res) => {
  let { supplierName, contactNumber } = req.body;
  connection.query(
    `INSERT INTO suppliers (supplierName, contactNumber) VALUES ('${supplierName}', '${contactNumber}')`,
    (err, results) => {
      if (err) {
        console.error("Error inserting supplier:", err);
        res.status(500).send("Error inserting supplier");
        return;
      } else {
        console.log(results);
      }
      if (results.affectedRows > 0) {
        res.status(201).send("Supplier added successfully");
      } else {
        res.status(400).send("Failed to add supplier");
      }
    }
  );
};
const findSuppliers = (req, res) => {
  connection.query(
    `SELECT * FROM suppliers WHERE supplierName LIKE 'F%';`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error fetching suppliers");
        return;
      }
      res.status(200).json(results);
    }
  );
};
module.exports = {
  addSupplier,
  alterColumn,
  findSuppliers
}