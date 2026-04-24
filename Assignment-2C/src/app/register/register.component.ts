import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css'],
    standalone: false
})
export class RegisterComponent {
    user: any = {
        name: '',
        email: '',
        password: ''
    };
    errorMessage: string = '';

    constructor(private authService: AuthService, private router: Router) { }

    register() {
        if (this.authService.register(this.user)) {
            this.router.navigate(['/login']);
        } else {
            this.errorMessage = 'User already exists!';
        }
    }
}
