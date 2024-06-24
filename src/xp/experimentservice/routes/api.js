const express = require("express");
const router = express.Router();

const db = require("../db/db");

router.get("/experiments", async function (req, res, next) {
    const experiments = await db.getExperiments();
    res.json(experiments);
});

router.post("/experiments", async function (req, res, next) {
    console.log(req.body);
    const experiment = await db.createExperiment(req.body);
    res.json(experiment);
});

router.get("/experiments/:id", async function (req, res, next) {
    const experiment = await db.getExperiment(req.params.id);
    res.json(experiment);
});

module.exports = router;
