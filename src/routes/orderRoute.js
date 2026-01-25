const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  addOrder,
  getAllOrders,
  searchOrdersByDate,
} = require("../controllers/orderController");

router.post("/addorder", auth, addOrder); // POST /orders
router.get("/", getAllOrders); // GET /orders
router.get("/byDate", searchOrdersByDate); // GET /ordersByDate

module.exports = router;
