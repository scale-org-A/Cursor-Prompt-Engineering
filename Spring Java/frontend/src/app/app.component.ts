import { Component } from '@angular/core';

/**
 * Main application component
 * 
 * @Component - Marks this class as an Angular component
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'User Management System';
}
