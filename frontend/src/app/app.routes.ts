import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { CarsComponent } from './cars/cars';
import { CarDetailsComponent } from './car-details/car-details';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { SupportComponent } from './support/support';
import { Bookings } from './bookings/bookings';
import { AdminComponent } from './admin/admin';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'cars', component: CarsComponent },
    { path: 'car-details', component: CarDetailsComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'support', component: SupportComponent },
    { path: 'contact', component: SupportComponent },
    { path: 'booking', component: Bookings },
    { path: 'admin', component: AdminComponent },
];
