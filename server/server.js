import express from "express"; //clean it up so it is easier to write
import cors from "cors"; //prevent errors of accessing the server from a different port
import { createServer } from "http"; //creates an http server
import { Server } from "socket.io"; //create a socket.io server

const PORT = 3000;
const app = express();
app.use(cors());
app.use(express.json());

const server = createServer(app); //adding an http wrapper to our express/node.js app
const io = new Server(server, { cors: { origin: "*" } }); //creating websocket connection for our http server, continous connection for our server and browser, cors origin means it disregards what type of browser connects to our server

let messages = [{ text: "first post!" }];
let name = [{ name: "Jamie" }];


io.on("connection", (socket) => {
    // console.log("connected")
    socket.emit("messages", messages);   // send history to the new user

    socket.on("newMessage", (text) => {
        messages.push({ text });
        io.emit("messages", messages);     // tell everyone
  });

    socket.on("disconnect", () => {
        console.log("disconnected")
    });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


// //route for reading data from the server
// app.get("/api/messages", (req, res) => {
//     res.json(messages);          
// });

// app.get("/api/name", (req, res) => {
//   res.json(name);
// });

// //new route to push data to our server
// app.post("/api/messages", (req, res) => {
//     messages.push(req.body);      //JSON the client sent
//     res.json(messages);          //sends back updated list
// });

// //delete route
// app.delete("/api/messages", (req, res) => {
//     messages = [];
//     res.json(messages);
// })


// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });