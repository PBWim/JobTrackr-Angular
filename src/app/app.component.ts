import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar.component';
import { AuthService } from './core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CommonModule],
  template: `
    <app-navbar *ngIf="authService.isLoggedIn()" />
    <main [class.with-nav]="authService.isLoggedIn()">
      <router-outlet />
    </main>
  `,
  styles: [`
    main { padding: 24px; }
    main.with-nav { padding-top: 88px; }
  `]
})
export class AppComponent {
  constructor(public authService: AuthService) {}
}
