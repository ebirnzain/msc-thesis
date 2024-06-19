const Service = require("./service");
const router = require("./routes");

const service = new Service()
    .withBodyParser()
    .use(router);

module.exports = service.start();
