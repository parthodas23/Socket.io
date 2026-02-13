import React from "react";
import { useState, useEffect } from "react";
import { io } from "socket.io-client";

function App() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  const socket = io("http://localhost:3000/");

  useEffect(() => {
    socket.on("messages", (message) => {
      setMessages([...messages, message]);
    });

    return () => {
      socket.off("message");
    };
  }, [messages]);

  const sendMessage = () => {
    if (inputMessage.trim() !== "") {
      socket.emit("messages", inputMessage);
      setInputMessage("");
    }
  };

  return (
    <div>
      {/* Input Messages section */}

      <div>
        <input
          type="text"
          placeholder="Type you message...."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />

        <button onClick={sendMessage}>Send Msg</button>
      </div>

      <section>
        {messages?.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </section>
    </div>
  );
}

export default App;
