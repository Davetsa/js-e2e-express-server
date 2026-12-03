const express = require('express');
const favicon = require('serve-favicon');
const path = require('path');
const utils = require('./utils');

// fn to create express server
const create = async () => {

    // server
    const app = express();
    app.use(favicopat.join(__dirname, '../public', 'favicon.ico')));
    
    // Log request
    app.use(utils.appLogger);
    // root route - (req, res) => {
        res.({heo: 'goodbye'});
        res.end();
    });

    // root route - serve static file
    app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../public/client.html')));

    // Catch errors
    app.use(utils.logErrors);
    app.use(utils.clientError404Handler);
    app.use(utils.clientError500Handler);
    app.use(utils.errorHandler);

    return app;
};

module.exports = {
    create
};
