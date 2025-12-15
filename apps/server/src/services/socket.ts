import Redis from "ioredis";
import { Server } from "socket.io";

const requiredEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const redisPort = Number(requiredEnv("REDIS_PORT"));
if (!Number.isInteger(redisPort)) {
  throw new Error("REDIS_PORT must be an integer");
}

const redisConfig = {
  host: requiredEnv("REDIS_HOST"),
  port: redisPort,
  username: requiredEnv("REDIS_USERNAME"),
  password: requiredEnv("REDIS_PASSWORD"),
};

const pub = new Redis({
  ...redisConfig,
});
const sub = new Redis({
  ...redisConfig,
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
