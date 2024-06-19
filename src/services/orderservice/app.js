const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const cookieSession = require("cookie-session");
const logger = require("morgan");

const router = require("./routes");
const app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(cookieSession({name: "session", keys: ["key1", "key2"]}));

app.use("/", router);

app.use(function (req, res, next) {
    console.log("error a");
    next(createError(404));
});

app.use(function (err, req, res, next) {
    console.log("error b")
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};
    res.status(err.status || 500);
    res.json({error: err.message});
});

module.exports = app;