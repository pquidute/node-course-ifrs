const express = require("express");
const morgan = require("morgan");
const itemsRoutes = require("./routes/items");

const app = express();
app.use(express.json());
const PORT = 3000;

app.use(morgan("dev"));
app.use("/", itemsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http: //localhost:${PORT}`);
});
