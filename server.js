const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ildizdagi index.html, manifest.json, sw.js fayllarni berish
app.use(express.static(__dirname, { index: "index.html" }));

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// Fallback (Express 5 mos)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
