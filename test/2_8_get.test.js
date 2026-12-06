// deps

    // natives
    const { join } = require("node:path");
    const { strictEqual } = require("node:assert");

    // locals
    const NodeConfManager = require(join(__dirname, "..", "lib", "src", "main.cts"));

// consts

    const CONF_FILE = join(__dirname, "conf.json");

// tests

describe("get", () => {

    const conf = new NodeConfManager(CONF_FILE, true);

    beforeAll(() => {

        conf.clear();

        return conf.deleteFile();

    });

    afterAll(() => {

        conf.clear();

        return conf.deleteFile();

    });

    it("should get a value", () => {

        conf.set("usr", {
            "login": "login",
            "pwd": "pwd"
        });

        const usr = conf.get("usr");

        strictEqual(usr.login, "login", "check file existance failed");

        usr.login = "login2";

        strictEqual(usr.login, "login2", "check file existance failed");
        strictEqual(conf.get("usr").login, "login", "check file existance failed");

    });

});
