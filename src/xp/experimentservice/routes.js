var express = require("express");
var router = express.Router();

const db = require("./db/db");

router.post("/", async function (req, res, next) {
    console.log(req.body);
    const experiment = await db.createExperiment(req.body);
    res.json(experiment);
});

router.get("/", async function (req, res, next) {
    const experiments = await db.getExperiments();
    res.json(experiments);
});

router.get("/:id", async function (req, res, next) {
    const experiment = await db.getExperiment(req.params.id);
    res.json(experiment);
});

module.exports = router;
