const express = require('express');
const router = express.Router();

router.post('/checkout', function (req, res, next) {
    console.log(req.body);

    res.json({status: 'ok'});
});

module.exports = router;
