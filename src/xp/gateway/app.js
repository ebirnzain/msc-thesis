const express = require("express");
const logger = require("morgan");
const cookieParser = require("cookie-parser");
const cookieSession = require("cookie-session");
const {createProxyMiddleware} = require("http-proxy-middleware");

const app = express();

app.use(logger("dev"));
app.use(cookieParser());
app.use(cookieSession({name: "session", keys: ["key1", "key2"]}));

let experiments;
fetch("http://experimentservice:80").then(async function (response) {
    console.log("Fetching experiments");
    experiments = await response.json();
    console.log("Fetched experiments: " + JSON.stringify(experiments));
});
app.use(async function (req, res, next) {
    if (!experiments) {
        experiments = await (await fetch("http://experimentservice:80")).json();
    }
    next();
});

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
        target: url, changeOrigin: true
    })(req, res, next);
});

module.exports = app;