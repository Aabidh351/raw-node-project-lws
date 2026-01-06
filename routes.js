/*
Title: Routes
Description: Application Routes
Author: Aabid Hossain (originally from Sumit Saha)
Date: 06/01/26
*/

//Dependendcies
const {sampleHandler} = require('./handler/routeHandlers/sampleHandler');

const routes = {
    'sample': sampleHandler,
}

module.exports = routes;