const express = require("express");
const app = express();
app.use(express.json());

function logger(req, res, next) {
  const date = new Date().toLocaleString();

  console.log(`${req.method} ${req.originalUrl} ${date}`);

  next();
}

const authenticate = (req, res, next) => {
  const apikey = req.headers["x-api-key"];

  if (apikey === "movie123") {
    next();
  } else {
    return res.status(401).json({
      message: "Invalid API key",
    });
  }
};

const verifyAge = (req, res, next) => {
    const { age } = req.body || {};

  if (!Number.isInteger(age) || age <= 0) {
    return res.status(400).json({
      message: "Invalid or missing age",
    });
  }

  if (age < 18) {
    return res.status(403).json({
      message: "Age must be 18 or above",
    });
  }

  next();
}

app.use(logger);

app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API");
});

app.get("/movies", authenticate, (req, res) => {
  res.send("Available Movies");
});

app.post("/book", authenticate, verifyAge, (req, res) => {
    res.status(200).json({
        message: "Ticket booked successfully"
    });
});

app.listen(4008, () => {
  console.log("Server is running ");
});
