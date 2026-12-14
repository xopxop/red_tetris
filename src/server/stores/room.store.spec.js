import { expect } from 'chai';
import RoomStore from './room.store.js';

describe('RoomStore', () => {
  let store;

  beforeEach(() => {
    store = new RoomStore();
  });

  describe('getAll()', () => {
    it('should return an empty array', () => {
      // act
      const result = store.getAll();
      
      // assert
      expect(result).to.deep.equal([]);
    });

    it('should return all saved rooms', () => {
      // arrange
      const roomOneDto = { id: 'room-one' };
      const roomTwoDto = { id: 'room-two' };
      store.save(roomOneDto);
      store.save(roomTwoDto);
      
      // act
      const result = store.getAll();

      // assert
      expect(result).to.have.lengthOf(2);
      expect(result).to.deep.equal([roomOneDto, roomTwoDto]);
    });
  });

  describe('getById', () => {
    const idOne = 'room-one';
    const idTwo = 'room-two';
    const roomOneDto = { id: idOne };
    const roomTwoDto = { id: idTwo };

    beforeEach(() => {
      // arrange
      store.save(roomOneDto);
      store.save(roomTwoDto);
    });

    it('should return matched room by Id', () => {
      // act
      const resultOne = store.getById(idOne);
      const resultTwo = store.getById(idTwo);

      // assert
      expect(resultOne).to.equal(roomOneDto);
      expect(resultTwo).to.equal(roomTwoDto);
    });

    it('should return null when there is no matches', () => {
      // act
      const result = store.getById('non-maching-id');

      // assert
      expect(result).to.equal(null);
    });
  });

  describe('save', () => {
    it('should save a new roomDTO', () => {
      // arrange
      const roomDTO = { id: 'room' };

      // act
      store.save(roomDTO);

      // arrange
      expect(store.getById(roomDTO.id)).to.equal(roomDTO);
    });
  });

  describe('updateById', () => {
    it('should update the roomDTO', () => {
      // arrange
      const roomId = 'test-id';
      const roomNameBeforeUpdating = "this is a string";
      const roomNameAfterUpdating = "this is a new string";
      const roomDto = { id: roomId, name: roomNameBeforeUpdating };
      const cbFnc = (roomDto) => roomDto.name = roomNameAfterUpdating;
      store.save(roomDto);

      // act
      const roomNameResultBeforeUpdating = store.getById(roomId).name;
      store.updateById(roomId, cbFnc);
      const roomNameResultAfterUpdating = store.getById(roomId).name;

      // asser
      expect(roomNameResultBeforeUpdating).to.equal(roomNameBeforeUpdating);
      expect(roomNameResultAfterUpdating).to.equal(roomNameAfterUpdating);
    });
  });

  describe('deleteById', () => {
    it('should remove a roomDTO and return true', () => {
      // arrange
      const roomId = 'test-id';
      const roomDto = { id: roomId };
      store.save(roomDto);

      // act
      const roomDtoBeforeDeletionResult = store.getById(roomId);
      const deletionResult = store.deleteById(roomId);
      const roomDtoAfterDeletionResult = store.getById(roomId);

      // arrange
      expect(roomDtoBeforeDeletionResult).to.equal(roomDto);
      expect(deletionResult).to.be.true;
      expect(roomDtoAfterDeletionResult).to.be.null;
    });

    it('should return false when deleting a non-existing roomID', () => {
      // act
      const result = store.deleteById('non-existingID');

      // assert
      expect(result).to.be.false;
    });
  });
});
