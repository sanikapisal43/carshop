import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent implements OnInit {
  bookings: any[] = [];
  isLoggedIn = false;
  password = '';

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
  }

  get totalRevenue() {
    return this.bookings.reduce((sum, b) => sum + (b.total || 0), 0);
  }

  get totalDays() {
    return this.bookings.reduce((sum, b) => sum + (b.days || 0), 0);
  }

  login() {
    if (this.password === 'admin123') {
      this.isLoggedIn = true;
      this.loadBookings();
    } else {
      alert('Wrong Password!');
    }
  }

  logout() {
    this.isLoggedIn = false;
  }

  deleteBooking(index: number) {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.bookings.splice(index, 1);
      localStorage.setItem('myBookings', JSON.stringify(this.bookings));
    }
  }
}