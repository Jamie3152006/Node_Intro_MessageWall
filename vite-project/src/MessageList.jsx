export default function MessageList({ messages }) {
  return (
    <ul>
      {messages.map((msg, i) => (
        <li key={i}>{msg.text} -{msg.username} {msg.time}</li>
      ))}
    </ul>
  );
}