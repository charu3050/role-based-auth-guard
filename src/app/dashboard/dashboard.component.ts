import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashBoardComponent {
  role: string = '';

  constructor(private loginService: LoginService, private router: Router) {
    this.role = this.loginService.getRole();
  }

  onClick() {
    this.router.navigate(['/menu1']);
  }
}
