const Service = require("./service");
const express = require("express");
const path = require("path");
const uuid = require("uuid");
const router = require("./routes");

const service = new Service()
    .withViews(path.join(__dirname, "views"), "pug")
    .withBodyParser()
    .use(express.static(path.join(__dirname, "public")))
    .withCookieSession();

const defaultConfiguration = {
    catalogService: "http://catalogservice:80",
    cartService: "http://cartservice:80",
    orderService: "http://orderservice:80",
    paymentService: "http://paymentservice:80",
    shippingService: "http://shippingservice:80"
};

service.use(function (req, res, next) {
    console.log(`Captured request for: ${req.originalUrl}. Session ID: ${req.session.id}`);
    req.session.id = req.session.id || uuid.v4();

    if (!req.session.assignment) {
        req.session.assignment = {
            configuration: defaultConfiguration
        };
        console.log(`${req.session.id} - No config passed. Using default configuration`);
    } else {
        console.log(`${req.session.id} - Using passed configuration`);
    }
    next();
});

service.use(router)
    .withErrorHandler("error");

module.exports = service.build();
