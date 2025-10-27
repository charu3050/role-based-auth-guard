import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private currentUser = { role: 'user2' };

  getRole(): string {
    return this.currentUser.role;
  }
}
