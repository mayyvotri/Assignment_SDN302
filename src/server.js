require("dotenv").config();
const express = require("express");
const app = express();
// api
const userRouter = require("./routes/userRoute");
const orderRouter = require("./routes/orderRoute");

const port = process.env.PORT || 8080;
const hostname = process.env.PORT_NAME;
const { CONNECT_DB, GET_DB } = require("./config/dbconfig");

//
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//

(async () => {
  await CONNECT_DB();
  const db = GET_DB();
})();
app.use("/user", userRouter);
app.use("/order", orderRouter);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server running at http://${hostname}:${port}`);
});
