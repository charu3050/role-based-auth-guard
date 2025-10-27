import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  const loginRole = loginService.getRole();

  const userRole = route.data['role'];

  if (loginRole === userRole) {
    return true;
  } else if (loginRole === 'user1') {
    return router.parseUrl('menu1');
  } else {
    return router.parseUrl('menu2');
  }
};
