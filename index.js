const express = require("express");
const app = express();
app.use(express.json());
app.use("/Products", require("./src/module/Products/product.controller.js"));
app.use("/Sales", require("./src/module/Sales/sales.controller.js"));
app.use("/Suppliers", require("./src/module/Suppliers/supplier.controller.js"));
app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});