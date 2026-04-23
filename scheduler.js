const logger = require('./logger');

logger("Scheduler up")

function scheduleTask(name, interval, task) {
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw new Error("Task name must be a non-empty string");
    }

    if (!Number.isInteger(interval) || interval <= 0) {
        throw new Error("Interval must be a positive integer (milliseconds)");
    }

    if (typeof task !== 'function') {
        throw new Error("Task must be a function");
    }

    setInterval(() => {
        task();
    }, interval);

    logger(`Task scheduled: "${name}" (every ${interval}ms)`);
}

module.exports = scheduleTask;