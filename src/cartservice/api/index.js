var express = require('express');
var router = express.Router();

router.post('/', function (req, res, next) {
    console.log(req.body);
    res.json({status: 'ok'});
});

router.get('/', function (req, res, next) {
    res.json({items: []});
});

router.delete('/', function (req, res, next) {
    console.log(req.body);
    res.json({status: 'ok'});
});

module.exports = router;
