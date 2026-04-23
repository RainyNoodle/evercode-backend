const config = require('./config');

const logger = function (message) {
    const now = new Date();
    const timestamp = now.toISOString().replace('T', ' ').slice(0, 19);
    console.log(`[${config.appName}] [${timestamp}] ${message}`);
};

module.exports = logger;