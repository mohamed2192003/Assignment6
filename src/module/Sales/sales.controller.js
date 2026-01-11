const express = require('express');
const { addSale, totalQuantitySold, productsNeverSold} = require('./sales.service.js');
const router = express.Router();
router.post('/add-sale', addSale);
router.get('/total-quantity-sold', totalQuantitySold);
router.get('/products-never-sold', productsNeverSold);
module.exports = router;