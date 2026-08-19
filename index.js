require("dotenv").config();

const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");

const app = express();
const PORT = 8001;

const MONGO_URI = process.env.MONGO_URI;

// EJS setup
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Home page
app.get("/", (req, res) => {
    res.render("home", {
        shortURL: null,
    });
});

// URL routes
app.use("/url", urlRoute);

// Connect MongoDB and start server
connectToMongoDB(MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server Started at PORT:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err);
    });