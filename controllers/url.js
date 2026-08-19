const shortid = require("shortid");
const URL = require("../models/url");


async function handleGenerateNewShortURL(req, res) {

    const body = req.body;

    if (!body.url) {
        return res.status(400).json({
            error: "url is required"
        });
    }

    const shortID = shortid();

    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    // If request came from the website form
    if (
        req.headers.accept &&
        req.headers.accept.includes("text/html")
    ) {
        return res.render("home", {
            shortURL: `http://localhost:8001/url/${shortID}`,
        });
    }

    // If request came from curl/API
    return res.json({
        id: shortID
    });
}


async function handleGetAnalytics(req, res) {

    const shortId = req.params.shortId;

    const result = await URL.findOne({ shortId });

    if (!result) {
        return res.status(404).json({
            error: "Short URL not found"
        });
    }

    return res.json({
        totalClicks: result.visitHistory.length,

        analytics: result.visitHistory.map(
            (visit) => visit.timestamp
        ),
    });
}


async function handleRedirectToURL(req, res) {

    const shortId = req.params.shortId;

    const result = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        },
        {
            new: true
        }
    );

    if (!result) {
        return res.status(404).json({
            error: "Short URL not found",
        });
    }

    return res.redirect(result.redirectURL);
}


module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
    handleRedirectToURL,
};