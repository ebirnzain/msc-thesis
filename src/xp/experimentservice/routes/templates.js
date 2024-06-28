const express = require("express");
const router = express.Router();
const axios = require("axios");
const db = require("../db/db");

router.get("/", async function (req, res, next) {
    let experiments = await db.getExperiments();
    console.log("Got experiments: ", experiments);
    res.render("index", {experiments: experiments});
});

router.get("/experiments/:id", async function (req, res, next) {
    let experiment = await db.getExperiment(req.params.id);
    console.log("Got experiment: ", experiment);
    res.render("experiment", {experiment: experiment});
});

router.post("/experiments", async function (req, res, next) {
    let experiment = await db.createExperiment(req.body);
    console.log("Created experiment: ", experiment);
    res.redirect("/experiments/" + experiment.id);
});

router.post("/experiments/:id/variants", async function (req, res, next) {
    let experiment = await db.getExperiment(req.params.id);
    req.body.serviceMapping = JSON.parse(req.body.serviceMapping);
    experiment.variants.push(req.body);
    await db.updateExperiment(req.params.id, experiment);
    console.log("Added variant to experiment: ", experiment);
    res.redirect("/experiments/" + experiment.id);
});

router.post("/experiments/:id/deploy", async function (req, res, next) {
    let experiment = await db.getExperiment(req.params.id);
    console.log("Deploying experiment: ", experiment);
    await db.updateExperiment(req.params.id, {deployed: true});
    res.redirect("/experiments/" + experiment.id);
});

module.exports = router;