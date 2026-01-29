const express = require("express");
const router = express.Router();
const {
  getAlluser,
  createUser,
  deleteUser,
  loginUser,
} = require("../controllers/userController");

router.get("/getall", getAlluser);

router.post("/create", createUser);
router.delete("/:userId", deleteUser);
router.post("/login", loginUser);

module.exports = router;
