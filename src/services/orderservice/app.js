const Service = require("./service");
const router = require("./routes");

const service = new Service()
    .withBodyParser()
    .withCookieSession()
    .use(router);

module.exports = service.start();