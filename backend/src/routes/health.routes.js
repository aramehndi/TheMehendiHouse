const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

router.get("/", (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    message: dbReady
      ? "MehandiHouse API is healthy"
      : "API is running but database is not connected",
    database: dbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
