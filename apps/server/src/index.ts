import http from "http";
import SocketService from "./services/socket";
async function init() {
  const httpServer = http.createServer();
  const PORT = process.env.PORT ?? 8001;
  const socketService = new SocketService();
  socketService.io.attach(httpServer);
  httpServer.listen(PORT, () => {
    console.log(`http server startde at ${PORT} http://localhost:${PORT}`);
  });
  socketService.initSocketListeners();
}
init();
