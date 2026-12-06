// deps

    // natives
    const { join } = require("node:path");
    const { throws } = require("node:assert");

    // locals
    const NodeConfManager = require(join(__dirname, "..", "lib", "src", "main.cts"));

// consts

    const CONF_FILE = join(__dirname, "conf.json");

// tests

describe("set", () => {

    const conf = new NodeConfManager(CONF_FILE, true);

    beforeAll(() => {

        conf.clear();

        return conf.deleteFile();

    });

    afterAll(() => {

        conf.clear();

        return conf.deleteFile();

    });

    it("should set a value", () => {

        throws(() => {
            conf.set(15);
        }, Error, "check type value does not throw an error");

    });

});
