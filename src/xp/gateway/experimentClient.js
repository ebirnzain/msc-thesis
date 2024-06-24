class ExperimentClient {
    constructor() {
        this.experiments = [];
    }

    async fetchExperiments() {
        const res = await fetch("http://experimentservice:80/api/experiments/");
        this.experiments = await res.json();
        console.log("fetched experiments: ", this.experiments);
    }

    getExperiments() {
        return this.experiments;
    }
}

module.exports = ExperimentClient;