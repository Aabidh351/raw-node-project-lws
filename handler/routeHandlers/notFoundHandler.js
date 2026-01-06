/*
Title: Not found Handler
Description: Not Found Handler
Author: Aabid Hossain (originally from Sumit Saha)
Date: 06/01/26
*/

//module scaffolding

const handler = {};

handler.notFoundHandler = (requestProps, callback) =>{
    console.log(requestProps);
    callback(404,{
        message: 'Page not found!.',
    });
}

module.exports = handler;