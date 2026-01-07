/*
Title: Uptime Monitoring Application
Description: A RESTful API to monitor up and down time of user defined links
Author: Aabid Hossain (originally from Sumit Saha)
Date: 05/01/26
*/

//dependencies
const http = require("http");
const url = require("url");
const { StringDecoder } = require("string_decoder");
const routes = require("./routes");
const { notFoundHandler } = require("./handler/routeHandlers/notFoundHandler");
const environment = require("./Env/environments");
const data = require("./lib/data");

data.create(
  "test",
  "newFile",
  { name: "Bangladesh", language: "Bangla" },
  (err) => {
    console.log(`Error detected: ${err}`);
  }
);

//app object - module scaffolding
const app = {};

//configuration
/*app.config = {
   port: 5000,
 }; */

//create server
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(environment.port, () => {
    console.log(`Listening to Server ${environment.port}...`);
  });
};

//Request Response handler
app.handleReqRes = (req, res) => {
  //Parsing the URL
  const parsedUrl = url.parse(req.url, true); //true considers every query after the url(/r?a=4&b=5)
  console.log(parsedUrl);
  const path = parsedUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryObj = parsedUrl.query;
  const headersObj = req.headers;
  console.log(headersObj);

  const requestProps = {
    parsedUrl,
    path,
    trimmedPath,
    method,
    queryObj,
    headersObj,
  };

  const chosenHandler = routes[trimmedPath]
    ? routes[trimmedPath]
    : notFoundHandler;

  const decoder = new StringDecoder("utf-8");
  let realData = "";
  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });
  req.on("end", () => {
    realData += decoder.end();
    chosenHandler(requestProps, (statusCode, payload) => {
      statusCode = typeof statusCode === "number" ? statusCode : 500;
      payload = typeof payload === "object" ? payload : {};

      const payloadString = JSON.stringify(payload);

      //return the final response
      res.writeHead(statusCode);
      res.end(payloadString);
    });
    res.end("Hello Programmers!");
  });
};

//Start the Server
app.createServer();
