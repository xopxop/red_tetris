import { expect } from 'chai';
import UserStore from './user.store.js';

describe('UserStore', () => {
  let store;

  beforeEach(() => {
    store = new UserStore();
  });

  describe('getAll()', () => {
    it('should return an empty array', () => {
      // act
      const result = store.getAll();
      
      // assert
      expect(result).to.deep.equal([]);
    });

    it('should return all saved users', () => {
      // arrange
      const userOneDto = { id: 'user-one' };
      const userTwoDto = { id: 'user-two' };
      store.save(userOneDto);
      store.save(userTwoDto);
      
      // act
      const result = store.getAll();

      // assert
      expect(result).to.have.lengthOf(2);
      expect(result).to.deep.equal([userOneDto, userTwoDto]);
    });
  });

  describe('getById', () => {
    const idOne = 'user-one';
    const idTwo = 'user-two';
    const userOneDto = { id: idOne };
    const userTwoDto = { id: idTwo };

    beforeEach(() => {
      // arrange
      store.save(userOneDto);
      store.save(userTwoDto);
    });

    it('should return matched user by Id', () => {
      // act
      const resultOne = store.getById(idOne);
      const resultTwo = store.getById(idTwo);

      // assert
      expect(resultOne).to.equal(userOneDto);
      expect(resultTwo).to.equal(userTwoDto);
    });

    it('should return null when there is no matches', () => {
      // act
      const result = store.getById('non-maching-id');

      // assert
      expect(result).to.equal(null);
    });
  });

  describe('save', () => {
    it('should save a new userDto', () => {
      // arrange
      const userDto = { id: 'user' };

      // act
      store.save(userDto);

      // arrange
      expect(store.getById(userDto.id)).to.equal(userDto);
    });
  });

  describe('deleteById', () => {
    it('should remove a userDto and return true', () => {
      // arrange
      const userId = 'test-id';
      const userDto = { id: userId };
      store.save(userDto);

      // act
      const userDtoBeforeDeletionResult = store.getById(userId);
      const deletionResult = store.deleteById(userId);
      const userDtoAfterDeletionResult = store.getById(userId);

      // arrange
      expect(userDtoBeforeDeletionResult).to.equal(userDto);
      expect(deletionResult).to.be.true;
      expect(userDtoAfterDeletionResult).to.be.null;
    });

    it('should return false when deleting a non-existing userID', () => {
      // act
      const result = store.deleteById('non-existingID');

      // assert
      expect(result).to.be.false;
    });
  });
});
