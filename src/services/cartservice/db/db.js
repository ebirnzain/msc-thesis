const {createClient} = require("redis");

const store = createClient({url: "redis://db_cartservice:6379"});

store.connect().then(() => {
    console.log("Connected to Redis");
}).catch(err => {
    console.log(err);
});

module.exports = store;