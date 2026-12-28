import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, UserResponse } from '../models/user.model';

/**
 * User service for API communication
 * 
 * @Injectable - Marks this class as a service that can be injected
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  private apiUrl = 'http://localhost:8080/api/users';
  
  constructor(private http: HttpClient) { }
  
  /**
   * Get all users with pagination
   * @param page page number
   * @param size page size
   * @param sortBy sort field
   * @param sortDir sort direction
   * @returns Observable of UserResponse
   */
  getUsers(page: number = 0, size: number = 10, sortBy: string = 'id', sortDir: string = 'asc'): Observable<UserResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('sortDir', sortDir);
    
    return this.http.get<UserResponse>(this.apiUrl, { params });
  }
  
  /**
   * Get user by ID
   * @param id user ID
   * @returns Observable of User
   */
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
  
  /**
   * Get user by username
   * @param username username
   * @returns Observable of User
   */
  getUserByUsername(username: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/username/${username}`);
  }
  
  /**
   * Create a new user
   * @param user user data
   * @returns Observable of User
   */
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
  
  /**
   * Update user
   * @param id user ID
   * @param user updated user data
   * @returns Observable of User
   */
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }
  
  /**
   * Delete user
   * @param id user ID
   * @returns Observable of void
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
  /**
   * Search users by name
   * @param firstName first name
   * @param lastName last name
   * @param page page number
   * @param size page size
   * @returns Observable of UserResponse
   */
  searchUsers(firstName?: string, lastName?: string, page: number = 0, size: number = 10): Observable<UserResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    if (firstName) {
      params = params.set('firstName', firstName);
    }
    if (lastName) {
      params = params.set('lastName', lastName);
    }
    
    return this.http.get<UserResponse>(`${this.apiUrl}/search`, { params });
  }
  
  /**
   * Get active users
   * @param page page number
   * @param size page size
   * @returns Observable of UserResponse
   */
  getActiveUsers(page: number = 0, size: number = 10): Observable<UserResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<UserResponse>(`${this.apiUrl}/active`, { params });
  }
}
