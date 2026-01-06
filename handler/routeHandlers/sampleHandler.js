/*
Title: Sample Handler
Description: Sample Handler
Author: Aabid Hossain (originally from Sumit Saha)
Date: 06/01/26
*/

//module scaffolding

const handler = {};

handler.sampleHandler = (requestProps, callback) =>{
    console.log(requestProps);
    callback(200,{
        message: 'This is the Sample Page.',
    });
}

module.exports = handler;