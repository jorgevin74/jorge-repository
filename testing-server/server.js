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

let receivedData = [];

// 4.) Set up the routing
// We set up the GET request in the first example

// app.get("/", (request, response) => {
//   response.send("server is working");
// });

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

// This is the endpoint which receives the form's submitted data
app.post("/submit", (request, response) => {
  // Since our form's method is POST, we use app.get to handle the request.
  // Our form's action attribute is "/submit", so
  // the endpoint we create is called "/submit".

  // request.query contains the data that was submitted in the form.
  console.log(request.body);

  // The "name" attribute on items inside of the form serves as the key inside of the request.query object.
  // For example, our <textarea> element which holds the message has a name attribute of "message",
  // So we can access its value (the text entered by the user) through "request.query.message".
  console.log(request.body.message);

  // We add all of our data to an array, so we can also display it through the /messages endpoint.
  receivedData.push({
    user: request.body.username,
    message: request.body.message,
  });

  // We add a personalized follow-up message.
  response.send("Thank you for your submission, " + request.query.username);
});

app.get("/messages", (request, response) => {
  if (recievedData.length == 0) {
    //if no data send appropriate message
    response.send("no messages yet... ");
  } else {
    //this will send a JSON response, populated with our data array
    response.json({ messages: recievedData });
  }
});

app.listen(5001, function () {
  console.log("server is running!");
});

//afterwards to test you would type "http://localhost:5001"

//6.) sending date from client to server

//we can construct a query using URLSearchParams(). The query is everything that comes after a ? in a url, and we can retrieve that information on the server-side using request.query

//we can construct a BODY using options inside of a fetch request. The body is an object that comes through in the data of the request, so we can only see it by viewing the networking tab in our browser.
//we can retrieve that info on the server-side using request.body

//in order to use req.body, we need to include the app.use(express.urlencoded({ extended: true })); in the middleware;

//DONT FORGET TO SAVE

//1. git status
//2. git add .
//3. git commit -m "input your text here"
//4. git push
