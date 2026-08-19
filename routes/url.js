const express = require("express");

const {
    handleGenerateNewShortURL,
    handleGetAnalytics,
    handleRedirectToURL
} = require("../controllers/url");

const router = express.Router();

// Create short URL
router.post("/", handleGenerateNewShortURL);

// Analytics
router.get("/analytics/:shortId", handleGetAnalytics);

// Redirect
router.get("/:shortId", handleRedirectToURL);

module.exports = router;