import cors from "cors";
import express, { Express } from "express";
import {
  createServer,
  IncomingMessage,
  Server as ServerHttp,
  ServerResponse,
} from "http";
import { Server } from "socket.io";
import { PORT } from "./config/env";
import { errorMiddleware } from "./middlewares/error.middleware";
import { SampleRouter } from "./modules/sample/sample.router";
import { SocketService } from "./modules/socket/socket.service";

export class App {
  app: Express;
  server: ServerHttp<typeof IncomingMessage, typeof ServerResponse>;
  io: Server;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new Server(this.server, { cors: { origin: "*" } });

    this.configure();
    this.routes();
    this.sockets();
    this.handleError();
  }

  private configure() {
    this.app.use(cors());
    this.app.use(express.json());
  }

  private routes() {
    const sampleRouter = new SampleRouter();

    this.app.use("/samples", sampleRouter.getRouter());
  }

  private sockets() {
    new SocketService(this.io); // init socket
  }

  private handleError() {
    this.app.use(errorMiddleware);
  }

  public start() {
    this.server.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  }
}
