const Service = require("./service");
const router = require("./routes");

const service = new Service()
    .withBodyParser()
    .withCookieSession()
    .use(router)
    .withErrorHandler();

module.exports = service.build();