// server.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint único
app.get("/update", (req, res) => {
  res.json({
    minSupportedVersion: "0.2.0",
    downloadUrl: "https://nelsoncarrero.dev/finanow.apk"
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});