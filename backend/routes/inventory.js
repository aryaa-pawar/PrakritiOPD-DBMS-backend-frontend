const express = require("express");
const router = express.Router();

const inventoryController = require("../controllers/inventoryController");

router.post("/use", inventoryController.useInventory);

module.exports = router;