const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/health", (req, res) => {
  console.log("Health endpoint hit"); // 👈 debug log
  res.json({ status: "OK" });
});

app.get("/api/message", (req, res) => {
  console.log("Message endpoint hit"); // 👈 debug log
  res.json({ text: "Hello from backend!" });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});