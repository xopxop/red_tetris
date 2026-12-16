import { mock } from 'node:test';
import { expect } from 'chai';
import RoomService from './room.service.js';

describe('RoomService', () => {
  let service;
  const mockStore = {};

  beforeEach(() => {
    service = new RoomService(mockStore);
  });

  it('should create', () => {
    expect(service).to.not.be.null;
    expect(service).to.be.instanceOf(RoomService);
  });

  describe('getSimplifiedRoomList', () => {
    it('should return a simplified room list', () => {
      // arrange
      const mockRoomList = [
        {
          id: 'room-1',
          players: [{ userId: 'user-1' }, { userId: 'user-2' }]
        },
        {
          id: 'room-2',
          players: [{ userId: 'user-3' }]
        }
      ];
      mockStore.getAll = () => mockRoomList;
      
      // act
      const result = service.getSimplifiedRoomList();

      // assert
      expect(result).to.have.lengthOf(2);
      expect(result[0].players).to.be.equal(2);
      expect(result[1].players).to.be.equal(1);
    });
  });

  describe('createRoom', () => {
    it('should throw correct Error with invalid messages', () => {
      // arrange
      const invalidRoomNameMessage = "Invalid room name!";
      const invalidIsPublicRoomMessage = "Invalid isPublicRoom!";
      const inValidmaxPlayersMessage = "Invalid maxPlayers number";
      
      // act && assert
      expect(() => service.createRoom({ roomName: "" }))
        .to.throw(Error, invalidRoomNameMessage);
      expect(() => service.createRoom({ roomName: "test", isPublicRoom: null }))
        .to.throw(Error, invalidIsPublicRoomMessage);
      expect(() => service.createRoom({ roomName: "test", isPublicRoom: true, maxPlayers: 3 }))
        .to.throw(Error, inValidmaxPlayersMessage);
    });

    it('should call save fnc to save roomDto with public room', () => {
      // arrange
      const mockRoomName = "test-room";
      const mockIsPublicRoomValue = true;
      const mockMaxPlayersValue = 2;
      mockStore.save = mock.fn((_dto) => {});

      // act
      const result = service.createRoom({
        roomName: mockRoomName,
        isPublicRoom: mockIsPublicRoomValue,
        maxPlayers: mockMaxPlayersValue
      });

      // assert
      expect(mockStore.save.mock.callCount()).to.equal(1);
      expect(result.id).to.not.null;
      expect(result.name).to.equal(mockRoomName);
      expect(result.code).to.null;
      expect(result.isPublic).to.equal(mockIsPublicRoomValue);
      expect(result.maxPlayers).to.equal(mockMaxPlayersValue);
      expect(result.players).to.deep.equal([]);
    });

    it('should call save fnc to save roomDto with private room', () => {
      // arrange
      const mockRoomName = "test-room";
      const mockIsPublicRoomValue = false;
      const mockMaxPlayersValue = 2;
      mockStore.save = mock.fn((_dto) => {});

      // act
      const result = service.createRoom({
        roomName: mockRoomName,
        isPublicRoom: mockIsPublicRoomValue,
        maxPlayers: mockMaxPlayersValue
      });

      // assert
      expect(mockStore.save.mock.callCount()).to.equal(1);
      expect(result.id).to.not.null;
      expect(result.name).to.equal(mockRoomName);
      expect(result.code).to.not.null;
      expect(result.isPublic).to.equal(mockIsPublicRoomValue);
      expect(result.maxPlayers).to.equal(mockMaxPlayersValue);
      expect(result.players).to.deep.equal([]);
    });
  });
 
  describe('joinRoom', () => {
    it('should throw an error if roomId not found', () => {
      // arrange
      mockStore.getById = (_id) => null;

      // act && arrange
      expect(() => service.joinRoom("test-roomId", {})).to.throw(Error, "Room not found!");
    });

    it('should throw an error if the player is already in the room', () => {
      // arrange
      const mockUserId = "user-id";
      const mockRoomDto = { players: [{ userId: mockUserId }] }
      mockStore.getById = (id) => ({...mockRoomDto, id });

      // act && assert
      expect(() => service.joinRoom("test-roomId", { id: mockUserId })).to.throw(Error, "This player is already in the room!");
    })

    it('should throw an error if the room is already full', () => {
      // arrange
      const mockRoomDto = {
        maxPlayers: 2,
        players: [{ userId: "user-1" }, { userId: "user-2" }]
      };
      mockStore.getById = (id) => ({...mockRoomDto, id });
      
      // act && assert
      expect(() => service.joinRoom("roomId", { id: "user-3" })).to.throw(Error, "This room is already full!");
    })

    it('should let user join room', () => {
      // arrange
      const mockNewUser = {
        userId: "user-3",
        username: "user3",
        isHost: false,
        isReady: false
      }
      const mockRoomDto = {
        maxPlayers: 4,
        players: [
          { userId: "user-1", username: "user1", isHost: true, isReady: false },
          { userId: "user-2", username: "user2", isHost: false, isReady: false }]
      };
      mockStore.getById = (id) => ({...mockRoomDto, id });
      mockStore.save = (_roomId, _newDto) => {};

      // act
      const result = service.joinRoom("roomId", { id: mockNewUser.userId, username: mockNewUser.username });
      
      // assert
      expect(result).to.not.null;
      expect(result.players.length).to.equal(3);
      expect(result.players[2]).to.deep.equal(mockNewUser);
    });
  });

  describe('leaveRoom', () => {
    it('should throw an Error when room not found', () => {
      // arrange
      mockStore.getById = (_roomId) => null;

      // act && assert
      expect(() => service.leaveRoom("roomId", {})).to.throw(Error, "Room not found!");
    });
    
    it('should throw an Error when the player is not in the room', () => {
      // arrange
      const mockUserId = "user-id";
      const mockRoomDto = { players: [{ userId: mockUserId }] }
      mockStore.getById = (id) => ({...mockRoomDto, id });

      // act && assert
      expect(() => service.leaveRoom("roomId", { id: "user-id2" })).to.throw(Error, "This player is not in the room!");
    });

    describe('Host player', () => {
      it('shoud let this player leave the room then delete the room when there is no players left', () => {
        // arrange
        const host = { userId: "id1", username: "user1", isHost: true, isReady: false};
        const mockRoomDto = { maxPlayers: 2, players: [host] };
        mockStore.getById = (id) => ({...mockRoomDto, id });
        mockStore.deleteById = mock.fn((_roomId) => {});

        // act
        const result = service.leaveRoom("roomId", { id: host.userId, username: host.username });
        
        // assert
        expect(result).to.null;
        expect(mockStore.deleteById.mock.callCount()).to.equal(1);
      });

      it('should let this player leave the room and update the 2nd player to be host and change the isReady value to false', () => {
        // arrange
        const host = { userId: "id1", username: "user1", isHost: true, isReady: false };
        const guestOne = { userId: "id2", username: "user2", isHost: false, isReady: true };
        const guestTwo = { userId: "id3", username: "user3", isHost: false, isReady: true };
        const mockRoomDto = {
          maxPlayers: 4,
          players: [host, guestOne, guestTwo]
        };
        mockStore.getById = (id) => ({...mockRoomDto, id });
        mockStore.updateByIdWithUpdater = mock.fn((_roomId, _cb) => {});
        const mockRoomId = "roomId";
        const mockResult = {
          players: [
            { userId: guestOne.userId, username: guestOne.username, isHost: true, isReady: false},
            guestTwo
          ],
          hostChanged: true
        };
        // act
        const result = service.leaveRoom(mockRoomId, { id: host.userId, username: host.username });
        
        // assert
        expect(result).to.deep.equal(mockResult);
        expect(mockStore.updateByIdWithUpdater.mock.callCount()).to.equal(1);
      });
    });

    describe('Other player', () => {
      it('should let this player leave the room', () => {
        // arrange
        const host = { userId: "id1", username: "user1", isHost: true, isReady: false };
        const playerOne = { userId: "id2", username: "user2", isHost: false, isReady: true };
        const playerTwo = { userId: "id3", username: "user3", isHost: false, isReady: true };
        const mockRoomDto = {
          maxPlayers: 4,
          players: [host, playerOne, playerTwo]
        };
        mockStore.getById = (id) => ({...mockRoomDto, id });
        mockStore.updateByIdWithUpdater = mock.fn((_roomId, _cb) => {});
        const mockRoomId = "roomId";
        const mockResult = {
          players: [host, playerTwo],
          hostChanged: false
        };
        // act
        const result = service.leaveRoom(mockRoomId, { id: playerOne.userId, username: playerOne.username });
        
        // assert
        expect(result).to.deep.equal(mockResult);
        expect(mockStore.updateByIdWithUpdater.mock.callCount()).to.equal(1);
      });
    });
  });

  describe('userToggleIsReady', () => {
    it('should throw an Error when room not found', () => {
      // arrange
      mockStore.getById = (_roomId) => null;

      // act && assert
      expect(() => service.userToggleIsReady("roomId", {})).to.throw(Error, "Room not found!");
    });

    it('should throw an Error when the player is not in the room', () => {
      // arrange
      const mockUserId = "user-id";
      const mockRoomDto = { players: [{ userId: mockUserId }] }
      mockStore.getById = (id) => ({...mockRoomDto, id });

      // act && assert
      expect(() => service.userToggleIsReady("roomId", { id: "user-id2" })).to.throw(Error, "This player is not in the room!");
    });

    it('should let the user toggle isReadyValue', () => {
      // arrange
      const host = { userId: "id1", username: "user1", isHost: true, isReady: false };
      const playerOne = { userId: "id2", username: "user2", isHost: false, isReady: true };
      const mockRoomDto = {
        maxPlayers: 2,
        players: [host, playerOne ]
      };
      mockStore.getById = (id) => ({...mockRoomDto, id });
      mockStore.updateByIdWithUpdater = mock.fn((_roomId, _cb) => {});
      const mockRoomId = "roomId";
      // act
      const result = service.userToggleIsReady(mockRoomId, { id: playerOne.userId, username: playerOne.username });
      
      // assert
      expect(result).to.equal(false);
      expect(mockStore.updateByIdWithUpdater.mock.callCount()).to.equal(1);
    });
  });
});


