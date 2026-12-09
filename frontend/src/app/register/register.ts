import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink, HttpClientModule],
    templateUrl: './register.html',
    styleUrls: ['./register.css']
})
export class RegisterComponent {
    name = '';
    email = '';
    password = '';
    loading = false;

    constructor(private http: HttpClient, private router: Router) { }

    register() {
        if (!this.name || !this.email || !this.password) {
            alert('Sagla bhara!');
            return;
        }
        this.loading = true;
        this.http.post('https://carshop-cazy.onrender.com/api/register', {
            name: this.name,
            email: this.email,
            password: this.password
        }).subscribe({
            next: (res: any) => {
                this.loading = false;
                alert(res.message);
                this.router.navigate(['/login']);
            },
            error: (err) => {
                this.loading = false;
                alert(err.error.message);
            }
        });
    }
}