const express = require("express");
const router = express.Router();
const {
  getAlluser,
  createUser,
  deleteUser,
  loginUser,
} = require("../controllers/userController");

// GET /user/getall
router.get("/getall", getAlluser);

// POST /user/create
router.post("/create", createUser);
router.delete("/:userId", deleteUser);
router.post("/login", loginUser);

module.exports = router;
