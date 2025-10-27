import React, { useState } from "react";

export default function MessageFormTab({ boats, onSend }) {
  const [boat, setBoat] = useState(boats[0].title);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSend({
      boat,
      text: message,
      date: new Date().toISOString(),
    });
    setMessage("");
    alert("Повідомлення відправлено!");
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 350, margin: "auto" }}>
      <label htmlFor="boatSelect">Обрати судно</label>
      <select
        id="boatSelect"
        value={boat}
        onChange={(e) => setBoat(e.target.value)}
        required
      >
        {boats.map((b) => (
          <option key={b.id} value={b.title}>
            {b.title}
          </option>
        ))}
      </select>
      <label htmlFor="messageText">Повідомлення</label>
      <textarea
        id="messageText"
        value={message}
        rows={4}
        maxLength={150}
        required
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button type="submit">Відправити</button>
    </form>
  );
}
