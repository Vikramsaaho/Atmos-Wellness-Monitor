import { io } from "socket.io-client";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:5005";

const socket = io(BACKEND_URL, {
  transports: ["websocket"],
});

export default socket;
