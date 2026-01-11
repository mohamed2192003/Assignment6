const connection = require("./../../database/connection.js");
const addSale = (req, res) => {
  let { productId, quantitySold, saleDate } = req.body;
  connection.query(
    `INSERT INTO sales (productId, quantitySold, saleDate) VALUES ('${productId}', '${quantitySold}', '${saleDate}')`,
    (err, results) => {
      if (err) {
        console.error("Error inserting sale:", err);
        res.status(500).send("Error inserting sale");
        return;
      } else {
        console.log(results);
      }
      if (results.affectedRows > 0) {
        res.status(201).send("Sale added successfully");
      } else {
        res.status(400).send("Failed to add sale");
      }
    }
  );
};
const totalQuantitySold = (req, res) => {
    connection.query(
        `SELECT SUM(quantitySold) AS totalQuantitySold FROM sales`,
        (err, results) => {
            if (err) {
                console.error("Error fetching total quantity sold:", err);
                res.status(500).send("Error fetching total quantity sold");
                return;
            }
            res.status(200).json(results[0]);
        }
    );
};
const productsNeverSold = (req, res) => {
    connection.query(
        `SELECT * FROM products WHERE productID NOT IN (SELECT DISTINCT productId FROM sales);`,
        (err, results) => {
            if (err) {
                console.error("Error fetching products never sold:", err);
                res.status(500).send("Error fetching products never sold");
                return;
            }
            res.status(200).json(results);
        }
    );
};
module.exports = {
  addSale,
    totalQuantitySold,
    productsNeverSold
};
