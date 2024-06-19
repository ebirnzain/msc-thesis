const express = require("express");
const logger = require("morgan");
const cookieParser = require("cookie-parser");
const cookieSession = require("cookie-session");
const {createProxyMiddleware} = require("http-proxy-middleware");

const app = express();

app.use(logger("dev"));
app.use(cookieParser());
app.use(cookieSession({name: "session", keys: ["key1", "key2"]}));

const control = {
    id: 0, name: "Control", description: "The original setup", services: {
        "frontend": "http://frontend:80",
        "orderService": "http://orderservice:80",
        "cartService": "http://cartservice:80",
        "catalogService": "http://catalogservice:80",
        "paymentService": "http://paymentservice:80",
        "shippingService": "http://shippingservice:80"
    }
};

const experiments = [{
    id: 1,
    name: "A/B: Add notification service",
    description: "Add a new service that sends notifications to users about their orders.",
    scope: {
        "frontend": "Modified", "orderService": "Modified", "notificationService": "New"
    },
    variants: [control, {
        id: 1, name: "Treatment", description: "Add notifications to frontend and orderservice", services: {
            "frontend": "http://frontend:80",
            "orderService": "http://orderservice_a:80",
            "notificationService": "http://notificationservice:80",
            "cartService": "http://cartservice:80",
            "catalogService": "http://catalogservice:80",
            "paymentService": "http://paymentservice:80",
            "shippingService": "http://shippingservice:80"
        }
    }]
}, {
    id: 2,
    name: "A/B: Remove basket service",
    description: "Remove the basket service and handle the logic in the frontend service.",
    scope: {
        "frontend": "Modified", "cartService": "Removed"
    },
    variants: [control, {
        id: 1, name: "Treatment", description: "Handle basket logic in frontend", services: {
            "frontend": "http://frontend:80",
            "orderService": "http://orderservice:80",
            "catalogService": "http://catalogservice:80",
            "paymentService": "http://paymentservice:80",
            "shippingService": "http://shippingservice:80"
        }
    }]
}];

app.use(async function (req, res, next) {
    console.log("Captured request for: " + req.originalUrl);

    if (!req.session.assignment) {
        let experiment = experiments[Math.floor(Math.random() * experiments.length)];
        let variant = experiment.variants[Math.floor(Math.random() * experiment.variants.length)];
        req.session.assignment = {experiment: experiment.id, variant: variant.id, configuration: variant.services};
    }
    console.log(req.session.assignment);
    let url = req.session.assignment.configuration["frontend"];
    console.log("proxying to: " + url);

    return createProxyMiddleware({
        target: url,
        changeOrigin: true
    })(req, res, next);
});

app.use(express.json());
app.use(express.urlencoded({extended: false}));

module.exports = app;