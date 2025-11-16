const express = require("express");
const app = express();

let noOfRqstForUser = {};
setInterval(() => {
  noOfRqstForUser = {};
}, 3000);

app.use(function (req, res, next) {
  const userId = req.headers["user-id"];

  if (noOfRqstForUser[userId]) {
    noOfRqstForUser[userId] += 1;

    if (noOfRqstForUser[userId] > 2) {
      return res.status(404).send("No entry");
    } else {
      next();
    }
  } else {
    noOfRqstForUser[userId] = 1;
    next();
  }
});

app.get("/", function (req, res) {
  res.send("Ok from server");
});

app.listen(3000);
