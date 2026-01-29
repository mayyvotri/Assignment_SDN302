const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  addOrder,
  getAllOrders,
  searchOrdersByDate,
} = require("../controllers/orderController");

router.post("/addorder", auth, addOrder);
router.get("/", getAllOrders);
router.get("/byDate", searchOrdersByDate);

module.exports = router;
