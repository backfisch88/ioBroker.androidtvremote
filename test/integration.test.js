'use strict';

const path = require('node:path');
const { tests } = require('@iobroker/testing');

tests.integration(path.join(__dirname, '..'), {
    allowedExitCodes: [11],
    // Use the stable js-controller tag; "dev" and "latest" builds are sometimes broken.
    controllerVersion: 'stable',
});
