const port = process.env.PORT || 3000;
const express = require("express")
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get("/", function (req, res) {
  res.send("Verify me!!"); // This will serve your request to '/'.
});

app.listen(port, () => {
  console.log(`listening on ${port}`);
});

module.exports = app;