var express = require("express");
var router = express.Router();

const db = require("./db/db");

router.post("/",  function (req, res, next) {
    const ids = req.body.productIds.map(id => parseInt(id));
    const query = `SELECT *
                   FROM products
                   WHERE id IN (${ids.join(",")})`;
    db.query(query, (err, result) => {
        if (err) {
            console.log("Error querying DB", err);
            res.json({products: []});
            return;
        }
        res.json({products: result});
    });
});

router.get("/", function (req, res, next) {
    let products = [];
    db.query("SELECT * FROM products", (err, result) => {
        if (err) {
            console.log("Error querying DB", err);
            res.json({products: []});
            return;
        }
        console.log("Got products", result);
        res.json({products: result});
    });
});

module.exports = router;
