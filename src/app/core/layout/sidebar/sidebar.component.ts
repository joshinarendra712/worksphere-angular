import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  navigationItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Projects', route: '/projects', icon: 'projects' },
    { label: 'Tasks', route: '/tasks', icon: 'tasks' },
    { label: 'Kanban Board', route: '/kanban', icon: 'kanban' },
    { label: 'Team', route: '/team', icon: 'team' },
    { label: 'Calendar', route: '/calendar', icon: 'calendar' },
    { label: 'Reports', route: '/reports', icon: 'reports' },
  ];

  onNavigationClick(): void {
    this.closeSidebar.emit();
  }
}
