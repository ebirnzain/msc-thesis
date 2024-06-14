const express = require("express");
const logger = require("morgan");
const {Proxy} = require("axios-express-proxy");
const cookieParser = require("cookie-parser");

const app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

function sum(s) {
    return s.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
}

app.use(async function (req, res, next) {
    console.log("Captured request for: " + req.originalUrl);
    let sessionId = req.cookies["session.id"];

    if (sum(sessionId) % 2 === 0) {
        return Proxy('http://orderservice_a:80' + req.originalUrl, req, res);
    } else {
        return Proxy('http://orderservice_b:80' + req.originalUrl, req, res);
    }
});

module.exports = app;