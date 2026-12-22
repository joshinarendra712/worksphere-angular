import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  welcomeMessage = 'Welcome back, Narendra!';
  description = "Here's what's happening with your workspace today.";
}
