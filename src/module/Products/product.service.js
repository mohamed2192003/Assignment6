const connection = require("./../../database/connection.js");
const addCategoryColumn = (req, res) => {
  connection.query(
    `ALTER TABLE products ADD COLUMN category VARCHAR(255)`,
    (err, results) => {
      if (err) {
        console.error("Error adding category column:", err);
        res.status(500).send("Error adding category column");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Category column added successfully");
    }
  );
};
const dropCategoryColumn = (req, res) => {
  connection.query(
    `ALTER TABLE products DROP COLUMN category`,
    (err, results) => {
      if (err) {
        console.error("Error dropping category column:", err);
        res.status(500).send("Error dropping category column");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Category column dropped successfully");
    }
  );
};
const alterNullity = (req, res) => {
  connection.query(
    `ALTER TABLE products MODIFY COLUMN productName VARCHAR(255) NOT NULL`,
    (err, results) => {
      if (err) {
        console.error("Error altering nullity of category column:", err);
        res.status(500).send("Error altering nullity of category column");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Nullity of category column altered successfully");
    }
  );
};
const addProducts = (req, res) => {
  let { productName, price, stockQuantity, supplierID } = req.body;
  connection.query(
    `INSERT INTO products (productName, price, stockQuantity, supplierID) VALUES ('${productName}', ${price}, ${stockQuantity}, ${supplierID})`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error adding product");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Product added successfully");
    }
  );
};
const updateProductPrice = (req, res) => {
  let { productID, newPrice } = req.body;
  connection.query(
    `UPDATE products SET price = ${newPrice} WHERE productID = ${productID}`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error updating product price");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Product price updated successfully");
    }
  );
};
const deleteProducts = (req, res) => {
  let { productID } = req.body;
  connection.query(
    `DELETE FROM products WHERE productID = ${productID}`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error deleting product");
        return;
      } else {
        console.log(results);
      }
      res.status(200).send("Product deleted successfully");
    }
  );
};
const getHighStockProducts = (req, res) => {
  connection.query(
    `SELECT MAX(stockQuantity) AS highestStockQuantity FROM products;`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error fetching high stock products");
        return;
      }
      res.status(200).json(results);
    }
  );
};
const productNameDate = (req, res) => {
  connection.query(
    `SELECT p.ProductName, s.SaleDate FROM Sales s JOIN Products p ON s.ProductID = p.ProductID;`,
    (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).send("Error fetching product name and sale date");
        return;
      }
      res.status(200).json(results);
    }
  );
};
module.exports = {
  addCategoryColumn,
  dropCategoryColumn,
  alterNullity,
  addProducts,
  updateProductPrice,
  deleteProducts,
  getHighStockProducts,
  productNameDate
};