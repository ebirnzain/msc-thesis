const Service = require("./service");
const routes = require("./routes");

const service = new Service()
    .withBodyParser()
    .use(routes)
    .withErrorHandler();

module.exports = service.build();
