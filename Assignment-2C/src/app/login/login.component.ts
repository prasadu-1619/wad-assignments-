import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    standalone: false
})
export class LoginComponent {
    user: any = {
        email: '',
        password: ''
    };
    errorMessage: string = '';

    constructor(private authService: AuthService, private router: Router) { }

    login() {
        if (this.authService.login(this.user.email, this.user.password)) {
            this.router.navigate(['/profile']);
        } else {
            this.errorMessage = 'Invalid email or password!';
        }
    }
}
