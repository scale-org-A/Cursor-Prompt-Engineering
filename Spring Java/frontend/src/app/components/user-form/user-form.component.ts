import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

/**
 * User form component for creating and editing users
 * 
 * @Component - Marks this class as an Angular component
 */
@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  
  userForm: FormGroup;
  isEdit: boolean;
  isLoading = false;
  
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<UserFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: User | null, isEdit: boolean }
  ) {
    this.isEdit = data.isEdit;
    this.userForm = this.createForm();
  }
  
  ngOnInit(): void {
    if (this.isEdit && this.data.user) {
      this.populateForm(this.data.user);
    }
  }
  
  /**
   * Create the reactive form
   * @returns FormGroup
   */
  private createForm(): FormGroup {
    return this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', this.isEdit ? [] : [Validators.required, Validators.minLength(6)]],
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      phoneNumber: [''],
      isActive: [true]
    });
  }
  
  /**
   * Populate form with existing user data
   * @param user user data
   */
  private populateForm(user: User): void {
    this.userForm.patchValue({
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phoneNumber: user.phoneNumber,
      isActive: user.isActive
    });
    
    // Clear password field for edit mode
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
  }
  
  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.userForm.valid) {
      this.isLoading = true;
      const userData = this.userForm.value;
      
      // Remove password field if empty in edit mode
      if (this.isEdit && !userData.password) {
        delete userData.password;
      }
      
      if (this.isEdit && this.data.user?.id) {
        this.updateUser(this.data.user.id, userData);
      } else {
        this.createUser(userData);
      }
    } else {
      this.markFormGroupTouched();
    }
  }
  
  /**
   * Create a new user
   * @param userData user data
   */
  private createUser(userData: User): void {
    this.userService.createUser(userData).subscribe({
      next: (user) => {
        this.snackBar.open('User created successfully', 'Close', { duration: 3000 });
        this.dialogRef.close(user);
      },
      error: (error) => {
        console.error('Error creating user:', error);
        this.snackBar.open('Error creating user', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }
  
  /**
   * Update existing user
   * @param id user ID
   * @param userData updated user data
   */
  private updateUser(id: number, userData: User): void {
    this.userService.updateUser(id, userData).subscribe({
      next: (user) => {
        this.snackBar.open('User updated successfully', 'Close', { duration: 3000 });
        this.dialogRef.close(user);
      },
      error: (error) => {
        console.error('Error updating user:', error);
        this.snackBar.open('Error updating user', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }
  
  /**
   * Mark all form fields as touched to show validation errors
   */
  private markFormGroupTouched(): void {
    Object.keys(this.userForm.controls).forEach(key => {
      const control = this.userForm.get(key);
      control?.markAsTouched();
    });
  }
  
  /**
   * Close the dialog
   */
  onCancel(): void {
    this.dialogRef.close();
  }
  
  /**
   * Get error message for a form field
   * @param fieldName field name
   * @returns error message
   */
  getErrorMessage(fieldName: string): string {
    const control = this.userForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('email')) {
      return 'Please enter a valid email';
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.errors?.['minlength'].requiredLength;
      return `${fieldName} must be at least ${requiredLength} characters`;
    }
    if (control?.hasError('maxlength')) {
      const requiredLength = control.errors?.['maxlength'].requiredLength;
      return `${fieldName} must not exceed ${requiredLength} characters`;
    }
    return '';
  }
}
