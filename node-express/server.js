const express = require("express");
const morgan = require("morgan"); // imports morgan (lib for request logs)

const app = express();
const PORT = 3000;

// middleware request logging (APP LEVEL)
app.use(morgan("dev"));

// middleware for authentication (ROUTE LEVEL)
const checkAuth = (req, res, next) => {
  const auth = true; // simulates authentication

  if (auth) {
    next();
  } else {
    res.status(401).json({ message: "restrict access!" });
  }
};

app.get("/dashboard", checkAuth, (req, res) => {
  const { username, email } = req.query;
  res.json({
    message: `Welcome to the panel, ${username || "unknown"}!`,
    username: username || "unknown",
    email: email || "null",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http: //localhost:${PORT}`);
});
