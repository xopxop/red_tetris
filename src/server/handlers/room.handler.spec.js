import { createServer } from "http";
import { io as ioc } from "socket.io-client";
import { Server } from "socket.io";
import { expect } from "chai";
import { mock }from 'node:test';
import roomHandler from './room.handler.js';
import { LobbyEvent, ArenaEvent } from './event.enum.js';

describe("roomHandler", () => {
  let io, serverSocket, clientSocket;
  let mockRoomService = {};
  const mockBoardcaster = {
    arena: mock.fn((_e, _data) => {}),
    lobby: mock.fn((_roomId, _e, _data) => {})
  };

  before((done) => {
    const httpServer = createServer();
    io = new Server(httpServer);
    io.on("connection", (socket) => {
      serverSocket = socket;
      roomHandler(io, socket, mockRoomService, mockBoardcaster);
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

  describe('arena:getRoomList', () => {
    beforeEach(() => {
      // refresh the mock function before each test
      mockRoomService.getSimplifiedRoomList = () => {};
    });

    it('should catch error and return status error', (done) => {
      // arrange
      const errorMessage = "here is the error message";
      mockRoomService.getSimplifiedRoomList = mock.fn(() => {
        throw new Error(errorMessage);
      });
      console.error = mock.fn();

      // act && assert
      clientSocket.emit("arena:getRoomList", (response) => {
        expect(mockRoomService.getSimplifiedRoomList.mock.callCount()).to.equal(1);
        expect(console.error.mock.callCount()).to.equal(1);
        expect(response).to.deep.equal({ status: 'error', message: errorMessage });
        done();
      });
    });

    it('should get the room list', (done) => {
      // arrange
      const mockResult = [{ id: "room1"}, { id: "room2" }];
      mockRoomService.getSimplifiedRoomList = () =>  mockResult;

      // act && assert
      clientSocket.emit("arena:getRoomList", (response) => {
        expect(response).to.deep.equal({ status: 'success', data: mockResult });
        done();
      });
    });
  });

  describe('arena:createRoom', () => {
    beforeEach(() => {
      // refresh the mock function before each test
      mockRoomService.createRoom = () => {};
    });

    it('should catch error then return status error', (done) => {
      // arrange
      const errorMessage = "here is the error message";
      mockRoomService.createRoom = mock.fn((_data) => {
        throw new Error(errorMessage);
      });
      console.error = mock.fn();

      // act && assert
      clientSocket.emit("arena:createRoom", {}, (response) => {
        expect(mockRoomService.createRoom.mock.callCount()).to.equal(1);
        expect(console.error.mock.callCount()).to.equal(1);
        expect(response).to.deep.equal({ status: 'error', message: errorMessage });
        done();
      });
    });

    it('should create room then return status success and broasdcasting the Arena.Update', () => {
      // arrange
      const mockResultData = { id: "newRoom" };
      const mockBoardcastResult = {...mockResultData, players: 0 };
      mockRoomService.createRoom = () => mockResultData;

      // act && assert
      clientSocket.emit("arena:createRoom", {}, (response) => {
        expect(response).to.deep.equal({ status: 'success', data: mockResultData });
        expect(mockBoardcaster.arena.mock.callCount()).to.equal(1);
        expect(mockBoardcaster.arena.mock.calls[0].arguments[0]).to.equal(ArenaEvent.RoomAdd);
        expect(mockBoardcaster.arena.mock.calls[0].arguments[1]).to.deep.equal(mockBoardcastResult);
      });
    });
  });

  describe('arena:joinRoom', () => {
    it('should catch error and return error status with a message');
    it('should return success status with correct data and boardcast correct data');
  });
});

