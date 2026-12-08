//to start off the server you would do

//1. npm init (initializes the node project)
//2. npm install express (installs the external library called express JS)
//2.) express allows us to create web servers in node without having to write too much code, library does all heavy lifting.
//3. npm install -g nodemon (develops node.js apps by automatically restarting the node app when file changes are detected in our directory)
//3.) you can do "nodemon server.js" to run your server

//1.) we will import libraries to a global variable
// 'require' is syntax to import a library into our file. in our case we are importing the express library

const express = require("express");

//2.)use libraries to import another global variable
//create an express app, which uses the library (via the express variable)

const app = express();

//3.)middleware

//adds the public folder to serve static files which includes any css, html and js for front end
//urlencoded allows us to process the body o0f requests so we can use POST inside of forms

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// 4.) Set up the routing
// We set up the GET request in the first example

app.get("/", (request, response) => {
  response.send("server is working");
});

//first param = route / routing
// in the route, you determine what will happen when a user visit's a certain page

//What is the Path
//URL is a destination, the route is how you navigate to there.
//Each URL (uniform resource locator) is a unique web address. it represents the "location" of a specific resource on the internet

//depending on URL, may contain different structural elements, but there are 4 elements always present

//Top Level Domain (TLD) -- .com, .net, .org, .edu
//Domain Name -- apple.com, amazon.com (it's the name before the tld)
//Protocol -- always present, never visible (most common seen as HTTP and HTTPS)
//Path / File

//second param = callback

//anonymous function that takes two params (request, response) => {}

// request is data coming FROM the user
// response is the data SENT TO the user

//we can send a response using response.send() which allows us to send html inside of strings to format our code

//we can also redirect to another route: res.redirect("/");

//we can also "mask" filenames by creating a route and sending the files
//response.sendFile("guestbook.html", { root: "./public"});

//we can onlu use one of these responses at the end of each request handler
// response.send() -- sends one line of html
// response.redirect() -- redirect to a different route
// response.sendFile() -- redirect to a different page

//5.) Listen for Requests

//tells the node app to listen to the requests on the particular port.
//this is the absolute last thing you want to do in your server

app.listen(5001, () => {
  console.log("server is running!");
});

//afterwards to test you would type "http://localhost:5001"
