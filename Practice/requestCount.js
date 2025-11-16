const express = require("express");
const app = express();

let requestCount = 0;

function checkRqstCount(req, res, next) {
  requestCount += 1;
  next();
}

app.use(checkRqstCount);

app.get("/user", function (req, res) {
  res.status(200).json({
    name: "Shubham",
  });
});

app.get("/dummyuser", function (req, res) {
  res.status(200).json({
    msg: "created dummy user",
  });
});

app.get("/requestCount", function (req, res) {
  res.status(200).json({
    requestCount,
  });
});

app.listen(3000, () => {
  console.log("seriver is running on http://localhost:3000");
});
