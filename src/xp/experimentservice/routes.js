var express = require("express");
var router = express.Router();

const db = require("./db/db");

router.post("/", function (req, res, next) {
    console.log(req.body);
    const experiment = db.createExperiment(req.body);
    res.json(experiment);
});

router.get("/", function (req, res, next) {
    const experiments = db.getExperiments();
    res.json(experiments);
});

router.get("/:id", function (req, res, next) {
    const experiment = db.getExperiment(req.params.id);
    res.json(experiment);
});

module.exports = router;
