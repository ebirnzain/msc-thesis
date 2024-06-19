const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const cookieSession = require("cookie-session");
const logger = require("morgan");
const uuid = require("uuid");

const router = require("./routes");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(cookieSession({name: "session", keys: ["key1", "key2"]}));

app.use(function (req, res, next) {
    console.log(`Captured request for: ${req.originalUrl}. Session ID: ${req.session.id}`);
    req.session.id = req.session.id || uuid.v4();

    if (!req.session.configuration) {
        req.session.configuration = {
            catalogService: "http://catalogservice:80",
            cartService: "http://cartservice:80",
            orderService: "http://orderservice:80",
            paymentService: "http://paymentservice:80",
            shippingService: "http://shippingservice:80"
        };
        console.log(`${req.session.id} - Using default configuration`);
    } else {
        console.log(`${req.session.id} - Using custom configuration`);
    }
    next();
});

app.use(express.static(path.join(__dirname, "public")));

app.use("/", router);

app.use(function (req, res, next) {
    next(createError(404));
});

app.use(function (err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    res.status(err.status || 500);
    res.render("error");
});

module.exports = app;
