const express = require("express");

let app = express();
let createError = require("http-errors");
let path = require("path");
//HTTP request logger middleware designed to simplify loggging incoming HTTP requests in the app
let logger = require("morgan");

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

//connect express to hbs (uses handlebars as the template to render hbs files in the views folder)
app.set("view engine", "hbs");
//enables Morgan's "dev" logging format in the express app
app.use(logger("dev"));
//turns incoming JSON data into a readable Javascript object (needed to read data coming in from JSON files)
app.use(express.json());
//takes the URL encoded form data that the browser sends and turns it into readable javascript objects to be accessible through req.body(needed to read data coming in from forms)
app.use(express.urlencoded({ extended: true }));

//this will render to the home page of the pokedex
app.get("/", (req, res) => {
  res.render("index");
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

//makes the express app available to other files in our project
module.exports = app;

//end our server off with setting up the proper localhost to host our site temporarily
app.listen(5001, function () {
  console.log("server is running!");
});
