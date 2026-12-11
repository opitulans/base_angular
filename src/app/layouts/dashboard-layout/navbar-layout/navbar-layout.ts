import { Component } from '@angular/core';
import { Navbar } from '../../../components/navigation/navbar/navbar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-navbar-layout',
  imports: [Navbar, RouterOutlet],
  templateUrl: './navbar-layout.html',
  styleUrl: './navbar-layout.scss',
})
export class NavbarLayout {}
