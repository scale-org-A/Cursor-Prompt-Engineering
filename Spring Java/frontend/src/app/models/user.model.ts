/**
 * User model interface
 * Represents the structure of a user object
 */
export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  isActive?: boolean;
  roles?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * User response interface for API responses
 */
export interface UserResponse {
  content: User[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
}
