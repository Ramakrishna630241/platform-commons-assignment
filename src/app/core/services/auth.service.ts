import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { delay, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  currentUser = signal<User | null>(null);

  role = computed(() => this.currentUser()?.role ?? null);

  isAuthenticated = computed(() => !!this.currentUser());

  constructor() {
    this.restoreSession();
  }

  login(email: string, password: string): Observable<boolean> {
    return this.http.get<User[]>('assets/users.json').pipe(
      delay(600),
      map((users) => {
        const user = users.find(
          (u) => u.email === email && u.password === password,
        );

        if (!user) {
          return false;
        }

        const token = btoa(
          JSON.stringify({
            id: user.id,
            role: user.role,
          }),
        );

        sessionStorage.setItem('token', token);

        this.currentUser.set(user);

        return true;
      }),
    );
  }

  restoreSession() {
    const token = sessionStorage.getItem('token');

    if (!token) return;

    const payload = JSON.parse(atob(token));

    this.http.get<User[]>('assets/users.json').subscribe((users) => {
      const user = users.find((u) => u.id === payload.id);

      if (user) {
        this.currentUser.set(user);
      }
    });
  }

  logout() {
    sessionStorage.clear();

    this.currentUser.set(null);
  }
}
