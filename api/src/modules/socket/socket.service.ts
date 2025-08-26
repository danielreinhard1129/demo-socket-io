import { Server, Socket } from "socket.io";

export class SocketService {
  private io: Server;

  constructor(io: Server) {
    this.io = io;
    this.initialize();
  }

  private initialize() {
    this.io.on("connection", (socket: Socket) => {
      console.log("User connected:", socket.id);

      // menerima pesan dari client
      socket.on("chatMessage", (msg: string) => {
        console.log("Message received:", msg);

        // broadcast ke semua client
        this.io.emit("chatMessage", msg);
      });

      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
      });
    });
  }
}
