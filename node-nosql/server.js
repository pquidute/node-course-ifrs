const express = require("express");
const connectDB = require("./config/db");
const routes = require("./routes/itemRoutes");
const app = express();
const PORT = 3000;

connectDB;
app.use(express.json());
app.use("/items", routes);

app.listen(PORT, () => {
  console.log(`server running on PORT: ${PORT}`);
});
