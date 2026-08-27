import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * @description Layout component for all Authentication pages
 * Handles the responsive split-screen design
 */
@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.scss'
})
export class AuthLayout {}
