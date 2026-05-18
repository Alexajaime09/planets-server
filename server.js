const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const greetEmoji = "👋";

app.get("/", (req, res) => {
  res.send("Welcome to the hello/goodbye server.");
});

app.get("/earth", (req, res) => {
  res.send(`Earth is the third planet from the sun.It has one moon`);
});

app.get("/hello/:name", (req, res) => {});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
