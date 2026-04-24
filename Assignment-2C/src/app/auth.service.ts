import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private userKey = 'angular_auth_user';
    private sessionKey = 'angular_auth_session';

    constructor(private router: Router) { }

    register(user: any): boolean {
        const users = this.getUsers();
        // Check if email already exists
        if (users.find((u: any) => u.email === user.email)) {
            return false;
        }
        users.push(user);
        localStorage.setItem(this.userKey, JSON.stringify(users));
        return true;
    }

    login(email: string, password: string): boolean {
        const users = this.getUsers();
        const user = users.find((u: any) => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem(this.sessionKey, JSON.stringify(user));
            return true;
        }
        return false;
    }

    logout(): void {
        localStorage.removeItem(this.sessionKey);
        this.router.navigate(['/login']);
    }

    getUser(): any {
        const session = localStorage.getItem(this.sessionKey);
        return session ? JSON.parse(session) : null;
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem(this.sessionKey);
    }

    private getUsers(): any[] {
        const users = localStorage.getItem(this.userKey);
        return users ? JSON.parse(users) : [];
    }
}
