const { GET_DB } = require("../config/dbconfig");
const { ObjectId } = require("mongodb");

const addOrder = async (req, res) => {
  try {
    const { laptopId, quantity } = req.body;
    const userId = req.userId;

    const db = GET_DB();

    const laptop = await db.collection("laptops").findOne({
      _id: new ObjectId(laptopId),
    });

    if (!laptop) {
      return res.status(404).json({ message: "Laptop not found" });
    }

    if (laptop.stockQuantity < quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }
    await db
      .collection("laptops")
      .updateOne(
        { _id: new ObjectId(laptopId) },
        { $inc: { stockQuantity: -quantity } },
      );

    const result = await db.collection("orders").insertOne({
      userId: new ObjectId(userId),
      laptopId: new ObjectId(laptopId),
      quantity: quantity,
      orderDate: new Date(),
    });

    res.json({ message: "Order created successfully", order: result });
  } catch (error) {
    res.status(500).json({ message: "Error creating order" });
  }
};

// get all order
const getAllOrders = async (req, res) => {
  try {
    const db = GET_DB();

    const orders = await db
      .collection("orders")
      .aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $lookup: {
            from: "laptops",
            localField: "laptopId",
            foreignField: "_id",
            as: "laptop",
          },
        },
      ])
      .toArray();

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error getting orders" });
  }
};

const searchOrdersByDate = async (req, res) => {
  try {
    const { start, end } = req.query;

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (startDate >= endDate) {
      return res.status(400).json({
        message: "Invalid date range",
      });
    }

    const db = GET_DB();

    const orders = await db
      .collection("orders")
      .find({
        orderDate: {
          $gte: startDate,
          $lte: endDate,
        },
      })
      .toArray();

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error searching orders" });
  }
};

module.exports = { addOrder, getAllOrders, searchOrdersByDate };
