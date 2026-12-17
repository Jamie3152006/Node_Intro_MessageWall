import { useState } from 'react'
import { useEffect } from 'react'
import MessageInput from './MessageInput';
import MessageList from "./MessageList";
import { io } from "socket.io-client";


const socket = io("http://localhost:3000");

function MessageWall() {
  //variable for reading server messages
  const [messages, setMessages] = useState([]);
  //variable for posting server messages
//   const [text, setText] = useState(""); 
  //set to whatever time stamp when our page first loads
  const [time, setTime] = useState(new Date().toLocaleTimeString());


//   //only fetch messages after the component has rendered for the first time
//   useEffect(() => {
//   fetch("http://localhost:3000/api/messages")
//     .then((res) => res.json())
//     .then((data) => setMessages(data));
// }, []);

//listening for messages to update server with
useEffect(() => {
    socket.on("messages", setMessages);
    //if not rendering, turns off the websocket
    return () => socket.off("messages", setMessages);   // cleanup
  }, []);


  const sendMessage = (text) => {
    console.log(text);
    socket.emit("newMessage", text);
  };


//   const sendMessage = async () => {
//     const res = await fetch("http://localhost:3000/api/messages", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ text, time }),
//     });
    
//     setMessages(await res.json());
//     setText("");
    
//     setTime(new Date().toLocaleTimeString());
//     console.log("Message Sent:", text, "at", time)
// };


//   //this is the updated sendMessage with separate components
//   const sendMessage = async (text, username) => {
//     const res = await fetch("http://localhost:3000/api/messages", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ text, username, time }),
//     });
//     setMessages(await res.json());
//     setTime(new Date().toLocaleTimeString());
//   };

 //deltes mesaages
  const clearWall = async() => {
    const res = await fetch("http://localhost:3000/api/messages", { method: "DELETE" });
    setMessages(await res.json());
  }

  return(
    <>
        <button onClick = {clearWall}>Clear Messages</button>
        <MessageInput onSend={sendMessage} />
        <MessageList messages={messages} />
    </>
  )
}

export default MessageWall;