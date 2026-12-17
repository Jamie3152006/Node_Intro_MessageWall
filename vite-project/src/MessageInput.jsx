import { useState } from "react";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  const [username, setUsername] = useState("");

  const handleClick = () => {
    if (!text.trim()) return;
    onSend(text, username);   // report up to App
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Your name" />
      <button onClick={handleClick}>Post</button>
    </div>
  );
}