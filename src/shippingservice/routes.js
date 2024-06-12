var express = require("express");
var router = express.Router();

router.post("/", function (req, res, next) {
    console.log(req.body);
    const trackingId = Math.floor(Math.random() * 1000000);
    res.json({trackingId: trackingId});
});

module.exports = router;
