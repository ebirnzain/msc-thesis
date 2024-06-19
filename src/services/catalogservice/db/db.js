const mysql = require("mysql2");

class DBService {
    constructor() {
        this.client = mysql.createConnection({
            host: process.env.MYSQL_HOST,
            user: process.env.MYSQL_USER,
            password: process.env.MYSQL_PASSWORD,
            database: process.env.MYSQL_DATABASE
        });

        this.client.connect((err) => {
            if (err) {
                console.log("Error connecting to DB", err);
                return;
            }
            console.log("Connection established");
        });
    }

    getProducts() {
        return new Promise((resolve, reject) => {
            this.client.query("SELECT * FROM products;", (err, result) => {
                if (err) {
                    console.log("Error querying DB", err);
                    reject(err);
                    return;
                }
                resolve(result);
            });
        });
    }

    getProductsByIds(ids) {
        return new Promise((resolve, reject) => {
            const query = `SELECT *
                           FROM products
                           WHERE id IN (${ids.join(",")});`;
            this.client.query(query, (err, result) => {
                if (err) {
                    console.log("Error querying DB", err);
                    reject(err);
                    return;
                }
                resolve(result);
            });
        });
    }
}

module.exports = new DBService();


