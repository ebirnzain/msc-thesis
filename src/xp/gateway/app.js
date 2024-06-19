const Service = require("./service");
const {createProxyMiddleware} = require("http-proxy-middleware");
const ExperimentDB = require("./experimentDB");

const experimentDB = new ExperimentDB();
experimentDB.fetchExperiments();

const service = new Service()
    .withCookieSession();

service.use(async function (req, res, next) {
    console.log("Captured request for: " + req.originalUrl);

    if (!req.session.assignment) {
        let experiments = experimentDB.getExperiments();
        let experiment = experiments[Math.floor(Math.random() * experiments.length)];
        let variant = experiment.variants[Math.floor(Math.random() * experiment.variants.length)];
        req.session.assignment = {experiment: experiment.id, variant: variant.id, configuration: variant.services};
    }
    console.log(req.session.assignment);
    let url = req.session.assignment.configuration["frontend"];
    console.log("proxying to: " + url);

    return createProxyMiddleware({
        target: url, changeOrigin: true
    })(req, res, next);
});

module.exports = service.start();