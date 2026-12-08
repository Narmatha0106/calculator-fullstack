const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/calculate", (req, res) => {
  const { a, b, op } = req.body;
  const empty = (v) => v === undefined || v === null || String(v).trim() === "";
  if (empty(a) || empty(b)) return res.status(400).json({ error: "Please enter both numbers" });

  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return res.status(400).json({ error: "Please enter valid numbers" });
  }

  let result;
  switch (op) {
    case "add": result = x + y; break;
    case "subtract": result = x - y; break;
    case "multiply": result = x * y; break;
    case "divide":
      if (y === 0) return res.status(400).json({ error: "Cannot divide by zero" });
      result = x / y;
      break;
    default:
      return res.status(400).json({ error: "Unknown operation" });
  }
  // toPrecision avoids floating point noise (0.1 + 0.2 -> 0.3)
  res.json({ result: Number(result.toPrecision(12)) });
});

// In production, also serve the built React app
const clientDist = path.join(__dirname, "../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
