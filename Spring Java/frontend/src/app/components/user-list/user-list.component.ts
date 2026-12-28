import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { UserFormComponent } from '../user-form/user-form.component';

/**
 * User list component for displaying and managing users
 * 
 * @Component - Marks this class as an Angular component
 */
@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  
  displayedColumns: string[] = ['id', 'username', 'email', 'firstName', 'lastName', 'phoneNumber', 'isActive', 'actions'];
  dataSource = new MatTableDataSource<User>();
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  sortField = 'id';
  sortDirection = 'asc';
  
  searchFirstName = '';
  searchLastName = '';
  isLoading = false;
  
  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}
  
  ngOnInit(): void {
    this.loadUsers();
  }
  
  /**
   * Load users from the API
   */
  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers(this.pageIndex, this.pageSize, this.sortField, this.sortDirection)
      .subscribe({
        next: (response) => {
          this.dataSource.data = response.content;
          this.totalElements = response.totalElements;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading users:', error);
          this.snackBar.open('Error loading users', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
  }
  
  /**
   * Handle page change event
   * @param event page event
   */
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
  
  /**
   * Handle sort change event
   */
  onSortChange(): void {
    if (this.sort.active) {
      this.sortField = this.sort.active;
      this.sortDirection = this.sort.direction;
      this.pageIndex = 0; // Reset to first page
      this.loadUsers();
    }
  }
  
  /**
   * Search users by name
   */
  searchUsers(): void {
    this.pageIndex = 0; // Reset to first page
    this.isLoading = true;
    
    this.userService.searchUsers(this.searchFirstName, this.searchLastName, this.pageIndex, this.pageSize)
      .subscribe({
        next: (response) => {
          this.dataSource.data = response.content;
          this.totalElements = response.totalElements;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error searching users:', error);
          this.snackBar.open('Error searching users', 'Close', { duration: 3000 });
          this.isLoading = false;
        }
      });
  }
  
  /**
   * Clear search and reload all users
   */
  clearSearch(): void {
    this.searchFirstName = '';
    this.searchLastName = '';
    this.pageIndex = 0;
    this.loadUsers();
  }
  
  /**
   * Open user form dialog for creating a new user
   */
  openCreateDialog(): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      width: '500px',
      data: { user: null, isEdit: false }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadUsers();
      }
    });
  }
  
  /**
   * Open user form dialog for editing an existing user
   * @param user user to edit
   */
  openEditDialog(user: User): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      width: '500px',
      data: { user: user, isEdit: true }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadUsers();
      }
    });
  }
  
  /**
   * Delete user
   * @param user user to delete
   */
  deleteUser(user: User): void {
    if (confirm(`Are you sure you want to delete user ${user.username}?`)) {
      this.userService.deleteUser(user.id!)
        .subscribe({
          next: () => {
            this.snackBar.open('User deleted successfully', 'Close', { duration: 3000 });
            this.loadUsers();
          },
          error: (error) => {
            console.error('Error deleting user:', error);
            this.snackBar.open('Error deleting user', 'Close', { duration: 3000 });
          }
        });
    }
  }
  
  /**
   * Toggle user active status
   * @param user user to toggle
   */
  toggleUserStatus(user: User): void {
    const updatedUser = { ...user, isActive: !user.isActive };
    this.userService.updateUser(user.id!, updatedUser)
      .subscribe({
        next: () => {
          this.snackBar.open('User status updated successfully', 'Close', { duration: 3000 });
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error updating user status:', error);
          this.snackBar.open('Error updating user status', 'Close', { duration: 3000 });
        }
      });
  }
}
