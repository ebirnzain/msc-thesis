class ExperimentClient {
    constructor() {
        this.experiments = [];
        this.control = {};
    }

    async fetchExperiments() {
        const res = await fetch("http://experimentservice:80/api/experiments?deployed=true");
        this.experiments = await res.json();
        console.log(`Fetched ${this.experiments.length} experiments`);
    }

    async fetchControlVariant() {
        const res = await fetch("http://experimentservice:80/api/variants?isControl=true");
        this.control = (await res.json())[0];
    }

    getExperiments() {
        return this.experiments;
    }

    getControlVariant() {
        return this.control;
    }
}

module.exports = ExperimentClient;