const pkg = require('./package.json');

const config = {
    appName: pkg.name,
    version: pkg.version,
    description: pkg.description,
    author: pkg.author,

    environment: 'development',
    debug: true
};

module.exports = config;