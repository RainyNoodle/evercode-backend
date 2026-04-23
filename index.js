const logger = require("./logger");
const scheduleTask = require("./scheduler");

scheduleTask("runner", 10 * 1000, () => {
    logger("running")
})