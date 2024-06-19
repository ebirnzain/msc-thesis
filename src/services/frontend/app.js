const Service = require("./service");
const express = require("express");
const path = require("path");
const uuid = require("uuid");
const router = require("./routes");

const service = new Service()
    .withViews(path.join(__dirname, "views"), "pug")
    .withBodyParser()
    .use(express.static(path.join(__dirname, "public")))
    .withCookieSession()

service.use(function (req, res, next) {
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

service.use(router);

module.exports = service.start();
