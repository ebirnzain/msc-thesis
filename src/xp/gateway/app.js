const Service = require("./service");
const {createProxyMiddleware} = require("http-proxy-middleware");
const ExperimentClient = require("./experimentClient");

const experimentClient = new ExperimentClient();
setInterval(() => {
    experimentClient.fetchExperiments();
    experimentClient.fetchControlVariant();
}, 5000);

const service = new Service()
    .withCookieSession();

service.use(async function (req, res, next) {
    console.log("Captured request for: " + req.originalUrl);

    if (!req.session.assignment) {
        let experiments = experimentClient.getExperiments();
        let experiment = experiments[Math.floor(Math.random() * experiments.length)];
        let variant;
        if (!experiment) {
            experiment = {id: "none"};
            variant = experimentClient.getControlVariant();
        } else {
            variant = experiment.variants[Math.floor(Math.random() * experiment.variants.length)];
        }
        req.session.assignment = {
            experiment: experiment.id, variant: variant.id, configuration: variant.serviceMapping
        };
    }
    console.log(req.session.assignment);
    let url = req.session.assignment.configuration["frontend"];
    return createProxyMiddleware({
        target: url, changeOrigin: true
    })(req, res, next);
});

module.exports = service.build();