class ExperimentDB {
  constructor() {
    this.experiments = [];
  }

    async fetchExperiments() {
        const res = await fetch("http://experimentservice:80");
        this.experiments = await res.json();
    }

    getExperiments() {
        return this.experiments;
    }
}

module.exports = ExperimentDB;