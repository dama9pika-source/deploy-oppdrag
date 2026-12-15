const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>Hei fra Render!</h1><p>Deploy-oppdrag fungerer.</p>");
});

app.get("/api/status", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`Server kjører på port ${PORT}`));
