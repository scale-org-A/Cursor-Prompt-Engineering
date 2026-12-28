import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { UserListComponent } from './user-list.component';
import { UserService } from '../../services/user.service';
import { User, UserResponse } from '../../models/user.model';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let snackBar: jasmine.SpyObj<MatSnackBar>;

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

  beforeEach(async () => {
    const userServiceSpy = jasmine.createSpyObj('UserService', [
      'getUsers', 'getUserById', 'getUserByUsername', 'createUser', 
      'updateUser', 'deleteUser', 'searchUsers', 'getActiveUsers'
    ]);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      providers: [
        { provide: UserService, useValue: userServiceSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatSnackBar, useValue: snackBarSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    snackBar = TestBed.inject(MatSnackBar) as jasmine.SpyObj<MatSnackBar>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load users on init', () => {
    userService.getUsers.and.returnValue(of(mockUserResponse));

    component.ngOnInit();

    expect(userService.getUsers).toHaveBeenCalled();
    expect(component.dataSource.data).toEqual([mockUser]);
    expect(component.totalElements).toBe(1);
  });

  it('should handle page change', () => {
    userService.getUsers.and.returnValue(of(mockUserResponse));
    const pageEvent = { pageIndex: 1, pageSize: 20, length: 100 };

    component.onPageChange(pageEvent);

    expect(component.pageIndex).toBe(1);
    expect(component.pageSize).toBe(20);
    expect(userService.getUsers).toHaveBeenCalledWith(1, 20, 'id', 'asc');
  });

  it('should search users', () => {
    userService.searchUsers.and.returnValue(of(mockUserResponse));
    component.searchFirstName = 'Test';
    component.searchLastName = 'User';

    component.searchUsers();

    expect(userService.searchUsers).toHaveBeenCalledWith('Test', 'User', 0, 10);
    expect(component.dataSource.data).toEqual([mockUser]);
  });

  it('should clear search', () => {
    userService.getUsers.and.returnValue(of(mockUserResponse));
    component.searchFirstName = 'Test';
    component.searchLastName = 'User';

    component.clearSearch();

    expect(component.searchFirstName).toBe('');
    expect(component.searchLastName).toBe('');
    expect(component.pageIndex).toBe(0);
    expect(userService.getUsers).toHaveBeenCalled();
  });

  it('should open create dialog', () => {
    const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRef.afterClosed.and.returnValue(of(true));
    dialog.open.and.returnValue(dialogRef);

    component.openCreateDialog();

    expect(dialog.open).toHaveBeenCalled();
  });

  it('should open edit dialog', () => {
    const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRef.afterClosed.and.returnValue(of(true));
    dialog.open.and.returnValue(dialogRef);

    component.openEditDialog(mockUser);

    expect(dialog.open).toHaveBeenCalled();
  });

  it('should delete user', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    userService.deleteUser.and.returnValue(of(void 0));
    userService.getUsers.and.returnValue(of(mockUserResponse));

    component.deleteUser(mockUser);

    expect(userService.deleteUser).toHaveBeenCalledWith(1);
    expect(snackBar.open).toHaveBeenCalledWith('User deleted successfully', 'Close', { duration: 3000 });
  });

  it('should toggle user status', () => {
    const updatedUser = { ...mockUser, isActive: false };
    userService.updateUser.and.returnValue(of(updatedUser));
    userService.getUsers.and.returnValue(of(mockUserResponse));

    component.toggleUserStatus(mockUser);

    expect(userService.updateUser).toHaveBeenCalledWith(1, { ...mockUser, isActive: false });
    expect(snackBar.open).toHaveBeenCalledWith('User status updated successfully', 'Close', { duration: 3000 });
  });

  it('should handle error when loading users', () => {
    userService.getUsers.and.returnValue(throwError('Error'));

    component.loadUsers();

    expect(snackBar.open).toHaveBeenCalledWith('Error loading users', 'Close', { duration: 3000 });
    expect(component.isLoading).toBeFalse();
  });
});
