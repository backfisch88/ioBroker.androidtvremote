'use strict';

const path = require('node:path');
const { tests } = require('@iobroker/testing');

tests.integration(path.join(__dirname, '..'), {
    allowedExitCodes: [11],
    // Use the stable js-controller instead of the nightly "dev" builds, which are sometimes broken.
    controllerVersion: 'latest',
});
