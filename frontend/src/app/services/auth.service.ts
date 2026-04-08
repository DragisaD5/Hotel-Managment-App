import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  role: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private currentUserSubject = new BehaviorSubject<User | null>(JSON.parse(localStorage.getItem('currentUser') || 'null'));
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {}

  
  mockLogin(role: string, email: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user: User = { role, email };
        this.currentUserSubject.next(user);
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        resolve(true);
      }, 800); 
    });
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  getCurrentRole(): string | null {
    return this.currentUserSubject.value?.role || null;
  }
}
