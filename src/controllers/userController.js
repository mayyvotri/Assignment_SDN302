const { GET_DB } = require("../config/dbconfig");
const bcrypt = require("bcrypt");
const saltRounds = 10;
const jwt = require("jsonwebtoken");

//  lấy ra toàn bộ danh sách user có trong mg
const getAlluser = async (req, res) => {
  try {
    const db = GET_DB();
    const users = await db.collection("users").find({}).toArray();

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Error getting users",
      error: error.message,
    });
  }
};
// tạo mới 1 user có hỗ trợ mã hóa mật khẩu
const createUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const isPassword = await bcrypt.hash(password, saltRounds);
    const db = GET_DB();

    const result = await db.collection("users").insertOne({
      username,
      isPassword,
      createdAt: new Date(),
    });

    res.status(201).json({
      message: "User added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding user",
      error: error.message,
    });
  }
};

// delete 1 user và check xem user có order hay không
const { ObjectId } = require("mongodb");

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const db = GET_DB();

    // kiểm tra user có order chưa
    const existingOrder = await db.collection("orders").findOne({
      userId: new ObjectId(userId),
    });

    if (existingOrder) {
      return res.status(400).json({
        message: "Cannot delete users with existing orders.",
      });
    }

    // xóa user
    await db.collection("users").deleteOne({
      _id: new ObjectId(userId),
    });

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
};

// login and tạo jwt
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const db = GET_DB();

    const user = await db.collection("users").findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.isPassword);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      message: "Login success",
      token: token,
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};
module.exports = {
  getAlluser,
  createUser,
  deleteUser,
  loginUser,
};
