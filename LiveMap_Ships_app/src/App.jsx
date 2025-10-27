import React, { useState } from "react";
import Tabs from "./components/Tabs";
import MapTab from "./components/MapTab";
import MessageFormTab from "./components/MessageFormTab";
import MessagesListTab from "./components/MessagesListTab";
import "./App.css";

const boats = [
  { id: 0, title: "Судно 1", lat: 36.0, long: -123.0 },
  { id: 1, title: "Судно 2", lat: 26.0, long: -79.0 },
  { id: 2, title: "Судно 3", lat: 34.0, long: 141.0 },
  { id: 3, title: "Судно 4", lat: -34.0, long: 152.0 },
];

function App() {
  const [selectedBoat, setSelectedBoat] = useState(boats[0]);
  const [messages, setMessages] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);

  const tabs = [
    {
      label: "Карта",
      content: (
        <MapTab
          boats={boats}
          selectedBoat={selectedBoat}
          onSelectBoat={setSelectedBoat}
        />
      ),
    },
    {
      label: "Надіслати повідомлення",
      content: (
        <MessageFormTab
          boats={boats}
          onSend={(msg) => setMessages([...messages, msg])}
        />
      ),
    },
    {
      label: "Всі повідомлення",
      content: <MessagesListTab messages={messages} />,
    },
  ];

  return (
    <div className="App">
      <Tabs tabs={tabs} current={currentTab} onChange={setCurrentTab} />
      <footer>
        <a
          href="https://github.com/KaterinaGrabovyk"
          target="_blank"
          rel="noopener noreferrer"
        >
          Розробник Сайту
        </a>
      </footer>
    </div>
  );
}

export default App;
