//mysql client

const mysql = require("mysql2");
const connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
});

connection.connect((err) => {
    if (err) {
        console.log("Error connecting to DB", err);
        return;
    }
    console.log("Connection established");
});

module.exports = connection;