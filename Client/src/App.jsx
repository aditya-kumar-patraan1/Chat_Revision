import React, { useState, useEffect } from 'react';
import { initSocket } from '../socket';

const socket = initSocket();

const App = () => {
  const [myName, setMyName] = useState("");
  const [myInput, setMyInput] = useState("");
  const [message, setMessage] = useState("");
  const [allMessages, setAllMessages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (message === "") return;
    socket.emit("send:message", { message, username: myName });
    setMessage("");
  };

  useEffect(() => {
    socket.on("get:message", ({ message, username }) => {
      setAllMessages((prev) => [...prev, { username, message }]);
    });
    return () => socket.off("get:message");
  }, []);

  const handleName = (e) => {
    e.preventDefault();
    if (myInput.trim() === "") return;
    setMyName(myInput);
    setMyInput("");
  };

  return (
    <div style={styles.container}>
      
      {/* Username input */}
      {!myName && (
        <div style={styles.nameContainer}>
          <input
            type="text"
            placeholder="Enter your username..."
            value={myInput}
            onChange={(e) => setMyInput(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleName} style={styles.button}>
            Set Name
          </button>
        </div>
      )}

      {/* Chat messages */}
      {myName && (
        <>
          <h2 style={styles.heading}>Logged in as: {myName}</h2>
          <div style={styles.chatContainer}>
            <ul style={styles.messageList}>
              {allMessages.map((msg, index) => (
                <li
                  key={index}
                  style={{
                    ...styles.messageItem,
                    alignSelf: msg.username === myName ? 'flex-end' : 'flex-start',
                    backgroundColor: msg.username === myName ? '#DCF8C6' : '#FFF',
                  }}
                >
                  <strong>{msg.username}: </strong>{msg.message}
                </li>
              ))}
            </ul>

            {/* Message input */}
            <form onSubmit={handleSubmit} style={styles.inputContainer}>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                style={styles.input}
              />
              <button type="submit" style={styles.button}>Send</button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

// Simple inline styles
const styles = {
  container: {
    maxWidth: '500px',
    margin: '50px auto',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
  },
  nameContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  chatContainer: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '10px',
    height: '400px',
    overflowY: 'auto',
    backgroundColor: '#f9f9f9',
  },
  heading: {
    marginBottom: '10px',
  },
  messageList: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    flexGrow: 1,
  },
  messageItem: {
    padding: '8px 12px',
    borderRadius: '15px',
    maxWidth: '70%',
    wordWrap: 'break-word',
  },
  inputContainer: {
    display: 'flex',
    marginTop: '10px',
    gap: '10px',
  },
  input: {
    flexGrow: 1,
    padding: '8px',
    borderRadius: '20px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '8px 16px',
    borderRadius: '20px',
    border: 'none',
    backgroundColor: '#007BFF',
    color: '#fff',
    cursor: 'pointer',
  },
};

export default App;