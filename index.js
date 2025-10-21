var http = require ('http'); 
//create a server object:
http.createServer(function(req,res) { 
    res.write('This is my first node.js PROJECT'); //write a response to the client
    res.end(); //end the response
}).listen(8080); //the server object listens on the port 8080