/*
Title: Environments
Description: Handle all environment related stuffs
Author: Aabid Hossain (originally from Sumit Saha)
Date: 06/01/26
*/

const environment = {};
environment.staging = {
    port: 3000,
    envName: 'staging',
}
environment.production = {
    port: 5000,
    envName: 'production',
}

//determine which environment was passed
const currentEnv = typeof process.env.NODE_ENV === 'string' ? process.env.NODE_ENV : 'staging';

//export corresponding environment obj
const environmentToExport = typeof environment[currentEnv] === 'object' ? environment[currentEnv] : environment.staging;

module.exports = environmentToExport;