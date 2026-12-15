import { mock } from 'node:test';
import { expect } from 'chai';
import UserService from './user.service.js';

describe('UserService', () => {
  let service;
  const mockStore = {};

  beforeEach(() => {
    service = new UserService(mockStore);
  });

  it('should create', () => {
    expect(service).to.not.be.null;
    expect(service).to.be.instanceOf(UserService);
  });

  describe('getAllUsers', () => {
    it('should return an user list', () => {
      // arrange
      const mockUserList = [{ id: 'mock-id', username: 'mock-username'}];
      mockStore.getAll = () => mockUserList;
      
      // act
      const result = service.getAllUsers();

      // assert
      expect(result).to.be.equal(mockUserList);
    });
  });

  describe('createUser', () => {
    it('should throw correct Error with invalid username message', () => {
      // arrange
      const typeErrorMessage = "Invalid username: not a string!";
      const tooShortErrorMessage = "Invalid username: username too short!";
      const tooLongErrorMessage = "Invalid username: username too long!";
      
      // act && assert
      expect(() => service.createUser(42)).to.throw(Error, typeErrorMessage);
      expect(() => service.createUser("short")).to.throw(Error, tooShortErrorMessage);
      expect(() => service.createUser("long-username")).to.throw(Error, tooLongErrorMessage);
    });

    it('should call save fnc to save userDto', () => {
      // arrange
      mockStore.save = mock.fn((_dto) => {});

      // act
      service.createUser("test123");

      // assert
      expect(mockStore.save.mock.callCount()).to.be.equal(1);
    });
  });

  describe('getUserById', () => {
    it('should throw an error if userId not found', () => {
      // arrange
      mockStore.getById = (_id) => null;

      // act && arrange
      expect(() => service.getUserById("test-id")).to.throw(Error, "User not found!");
    });

    it('should return user if found', () => {
      // arrange
      const testDto = { id: "test-id", username: "test-username" };
      mockStore.getById = (_id) => testDto;

      // act
      const result = service.getUserById("test-id");

      // assert
      expect(result).to.be.equal(testDto);
    });
  });

  describe('deleteUserById', () => {
    it('should throw an Error when deleting an user return false', () => {
      // arrange
      mockStore.deleteById = () => false;

      // act && assert
      expect(() => service.deleteUserById("test-id")).to.throw(Error, "User not found!");
    });
    
    it('should not throw an error after succesful deleting an user', () => {
      // arrange
      mockStore.deleteById = () => true;

      // act && assert
      expect(() => service.deleteUserById("test-id")).to.not.throw(Error);
    });
  });
});

