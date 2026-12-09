import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './login.html',
    styleUrls: ['./login.css']
})
export class LoginComponent {
    email = '';
    password = '';
    message = '';
    loading = false;

    constructor(private http: HttpClient, private router: Router) { }

    login() {
        if (!this.email || !this.password) {
            this.message = 'Email aani Password donhi tak!';
            return;
        }
        this.loading = true;
        this.message = '';

        this.http.post<any>('https://carshop-cazy.onrender.com/api/login', {
            email: this.email,
            password: this.password
        }).subscribe({
            next: (res) => {
                this.loading = false;
                // Backend kadun yenara data save kar
                localStorage.setItem('user', JSON.stringify({ email: res.email, name: res.name }));
                alert('Login Success! Welcome ' + (res.name || this.email));
                this.router.navigate(['/']);
            },
            error: (err) => {
                this.loading = false;
                console.log('Login Error:', err);
                this.message = err.error?.message || 'Login Failed! Register kela aahe ka?';
            }
        });
    }
}