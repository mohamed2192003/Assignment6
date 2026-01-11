const express = require('express');
const {addSupplier, alterColumn, findSuppliers} = require('./supplier.service.js');
const router = express.Router();
router.post('/add-supplier', addSupplier);
router.put('/alter-supplier-name-length', alterColumn);
router.get('/find-suppliers', findSuppliers);
module.exports = router;