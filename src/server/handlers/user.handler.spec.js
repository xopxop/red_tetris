import { createServer } from "http";
import { io as ioc } from "socket.io-client";
import { Server } from "socket.io";
import { expect } from "chai";
import { mock }from 'node:test';
import userHandler from './user.handler.js';

describe("userHandler", () => {
  let io, serverSocket, clientSocket;
  let mockUserService = {};

  before((done) => {
    const httpServer = createServer();
    io = new Server(httpServer);
    io.on("connection", (socket) => {
      serverSocket = socket;
      userHandler(io, socket, mockUserService)
    });
    httpServer.listen(() => {
      const port = httpServer.address().port;
      clientSocket = ioc(`http://localhost:${port}`);
      clientSocket.on("connect", done);
    });
  });

  after(() => {
    io.close();
    clientSocket.disconnect();
  });

  describe('user:createUser', () => {
    beforeEach(() => {
      mockUserService.createUser = () => {};
    });

    it('should catch error and return status error', (done) => {
      // arrange
      const errorMessage = "here is the error message";
      mockUserService.createUser = mock.fn(() => {
        throw new Error(errorMessage);
      });
      console.error = mock.fn();

      // act && assert
      clientSocket.emit("user:createUser", "user-test", (response) => {
        expect(mockUserService.createUser.mock.callCount()).to.equal(1);
        expect(console.error.mock.callCount()).to.equal(1);
        expect(response).to.deep.equal({ status: 'error', message: errorMessage });
        done();
      });
    });

    it('should create user and return success status and the data', (done) => {
      // arrange
      const mockUserId = "mockUserId";
      mockUserService.createUser = () =>  mockUserId;

      // act && assert
      clientSocket.emit("user:createUser", "user-test", (response) => {
        expect(response).to.deep.equal({ status: 'success', data: mockUserId });
        done();
      });
    });
  });

  describe('user:deleteUser', () => {
    beforeEach(() => {
      mockUserService.deleteUser = () => {};
    });

    it('should catch error and return status error', (done) => {
      // arrange
      const errorMessage = "here is the error message";
      mockUserService.deleteUser = mock.fn(() => {
        throw new Error(errorMessage);
      });
      console.error = mock.fn();

      // act && assert
      clientSocket.emit("user:deleteUser", "user-test", (response) => {
        expect(mockUserService.deleteUser.mock.callCount()).to.equal(1);
        expect(console.error.mock.callCount()).to.equal(1);
        expect(response).to.deep.equal({ status: 'error', message: errorMessage });
        done();
      });
    });

    it('should delete user and return success status', (done) => {
      // arrange
      mockUserService.deleteUser = () =>  {};

      // act && assert
      clientSocket.emit("user:deleteUser", "user-test", (response) => {
        expect(response).to.deep.equal({ status: 'success' });
        done();
      });
    });
  });
});
