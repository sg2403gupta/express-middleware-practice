const express = require("express");

const app = express();

function checkAgeMiddleware(req, res, next) {
  const age = req.query.age;
  if (age >= 14) {
    next();
  } else {
    res.json({
      msg: "Sorry you are not of age yet..",
    });
  }
}

app.use(checkAgeMiddleware);
app.get("/ride1", function (req, res) {
  res.json({
    msg: "you have successfully riden the ride1",
  });
});

app.get("/ride2", function (req, res) {
  res.json({
    msg: "you have successfully riden the ride2",
  });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
