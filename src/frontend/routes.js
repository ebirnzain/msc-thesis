var express = require('express');
var router = express.Router();

router.get('/', function (req, res, next) {
    res.render('index', {title: 'Express'});
});

router.post('/checkout', function (req, res, next) {
    console.log(req.body);

    res.json({status: 'ok'});
});

module.exports = router;
