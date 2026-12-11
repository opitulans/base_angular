import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { NavbarLayout } from './navbar-layout/navbar-layout';
import { SidebarLayout } from './sidebar-layout/sidebar-layout';

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouterLink, NavbarLayout, SidebarLayout],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
})
export class DashboardLayout {
  private authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
}
