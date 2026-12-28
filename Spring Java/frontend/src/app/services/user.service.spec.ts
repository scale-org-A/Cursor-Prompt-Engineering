import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { User, UserResponse } from '../models/user.model';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    isActive: true
  };

  const mockUserResponse: UserResponse = {
    content: [mockUser],
    totalElements: 1,
    totalPages: 1,
    size: 10,
    number: 0,
    first: true,
    last: true,
    numberOfElements: 1
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get users', () => {
    service.getUsers(0, 10, 'id', 'asc').subscribe(response => {
      expect(response).toEqual(mockUserResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users?page=0&size=10&sortBy=id&sortDir=asc');
    expect(req.request.method).toBe('GET');
    req.flush(mockUserResponse);
  });

  it('should get user by id', () => {
    service.getUserById(1).subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('should get user by username', () => {
    service.getUserByUsername('testuser').subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/username/testuser');
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('should create user', () => {
    const newUser: User = {
      username: 'newuser',
      email: 'new@example.com',
      firstName: 'New',
      lastName: 'User',
      password: 'password123'
    };

    service.createUser(newUser).subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newUser);
    req.flush(mockUser);
  });

  it('should update user', () => {
    const updatedUser: User = {
      id: 1,
      username: 'updateduser',
      email: 'updated@example.com',
      firstName: 'Updated',
      lastName: 'User'
    };

    service.updateUser(1, updatedUser).subscribe(user => {
      expect(user).toEqual(updatedUser);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedUser);
    req.flush(updatedUser);
  });

  it('should delete user', () => {
    service.deleteUser(1).subscribe(() => {
      expect(true).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should search users', () => {
    service.searchUsers('Test', 'User', 0, 10).subscribe(response => {
      expect(response).toEqual(mockUserResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/search?page=0&size=10&firstName=Test&lastName=User');
    expect(req.request.method).toBe('GET');
    req.flush(mockUserResponse);
  });

  it('should get active users', () => {
    service.getActiveUsers(0, 10).subscribe(response => {
      expect(response).toEqual(mockUserResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/users/active?page=0&size=10');
    expect(req.request.method).toBe('GET');
    req.flush(mockUserResponse);
  });
});
