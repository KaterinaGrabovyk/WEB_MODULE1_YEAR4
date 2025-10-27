import React from "react";

export default function MessagesListTab({ messages }) {
  return (
    <div>
      <h2>Всі повідомлення</h2>
      {messages.length === 0 ? (
        <p>Ще немає повідомлень.</p>
      ) : (
        <ul id="List">
          {messages.map((msg, i) => (
            <li key={i}>
              <b>{msg.boat}</b>: {msg.text}{" "}
              <small>({new Date(msg.date).toLocaleString()})</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
