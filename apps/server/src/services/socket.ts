import Redis from "ioredis";
import { Server } from "socket.io";
const pub = new Redis({
  host: "redis-17793.c232.us-east-1-2.ec2.cloud.redislabs.com",
  port: 17793,
  username: "default",
  password: "MU4dPz5zh6YaiIKyVqaXVK29Rs0oJmed",
});
const sub = new Redis({
  host: "redis-17793.c232.us-east-1-2.ec2.cloud.redislabs.com",
  port: 17793,
  username: "default",
  password: "MU4dPz5zh6YaiIKyVqaXVK29Rs0oJmed",
});
class SocketService {
  private _io: Server;
  constructor() {
    console.log("init socket service");
    this._io = new Server({
      cors: {
        allowedHeaders: ["*"],
        origin: "*",
      },
    });
    sub.subscribe("MESSAGES");
  }
  get io() {
    return this._io;
  }
  public initSocketListeners() {
    const io = this.io;
    console.log("init listener ...");
    io.on("connect", (socket) => {
      console.log(socket.id, "new socket connected...");
      socket.on("event:message", async ({ msg }: { msg: string }) => {
        console.log("new message recvd", msg);
        await pub.publish("MESSAGES", JSON.stringify({ msg }));
      });
    });
    sub.on("message", (channel, message) => {
      if (channel === "MESSAGES") {
        io.emit("message-received", message);
      }
    });
  }
}
export default SocketService;
