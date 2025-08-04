import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { Container, TextField, Typography, Button, Stack } from "@mui/material";

function App() {
  const socket = useMemo(() => io("http://localhost:3000"), []);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [socketId, setSocketId] = useState("");
  const [messages, setMessages] = useState([]);
  const [roomName, setroomName] = useState("");


  const joinRoomHandler= (e) =>{
    e.preventDefault();
    socket.join()
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("message", { message, room });
    setMessage("");
  };

  useEffect(() => {
    socket.on("connect", () => {
      setSocketId(socket.id);
      console.log("connected", socket.id);
    });

    socket.on("recieve-message", (data) => {
      console.log(data);
      setMessages((Messages) => [...Messages, data]); // ✅ Fix
    });

    socket.on("welcome", (msg) => {
      console.log(msg);
    });

    return () => {
      socket.disconnect();
    };
  }, [socket]);

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" component="div" gutterBottom>
        Welcome to SaikatWebDev
      </Typography>
      <Typography variant="h6" component="div" gutterBottom>
        {socketId}
      </Typography>
      <form onSubmit={joinRoomHandler} >
        <Typography variant="h6" component="div" gutterBottom>
        Join Room
      </Typography>
          <TextField
          fullWidth
          margin="normal"
          label="Type Room Name"
          variant="outlined"
          value={roomName}
          onChange={(e) => setroomName(e.target.value)}
        />
        
         <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </form>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          margin="normal"
          label="Type your message"
          variant="outlined"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <TextField
          fullWidth
          margin="normal"
          label="Room"
          variant="outlined"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </form>

      <Stack spacing={2} mt={4}>
        {messages.map((m, i) => (
          <Typography key={i} variant="body1">
            {m.message}
          </Typography>
        ))}
      </Stack>
    </Container>
  );
}

export default App;
