import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './bookings.html',
  styleUrl: './bookings.css',
})
export class Bookings {
  name = '';
  phone = '';
  pickupDate = '';
  returnDate = '';
  booked = false;
  pricePerDay = 2499;

  constructor(private http: HttpClient) {
    // Car-details varun aaleli car ghene
    const savedCar = localStorage.getItem('selectedCar');
    if (savedCar) {
      const car = JSON.parse(savedCar);
      this.pricePerDay = car.price || 2499;
    }
    const p = localStorage.getItem('pickupDate');
    const r = localStorage.getItem('returnDate');
    if (p) this.pickupDate = p;
    if (r) this.returnDate = r;
  }

  get totalDays() {
    if (!this.pickupDate || !this.returnDate) return 0;
    const start = new Date(this.pickupDate).getTime();
    const end = new Date(this.returnDate).getTime();
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  get totalPrice() {
    return this.totalDays * this.pricePerDay;
  }

  confirmBooking() {
    if (!this.name || !this.phone || !this.pickupDate || !this.returnDate) {
      alert('Please fill all details!');
      return;
    }

    const newBooking = {
      car: 'Mahindra XUV700 AX7',
      name: this.name,
      phone: this.phone,
      pickup: this.pickupDate,
      return: this.returnDate,
      days: this.totalDays,
      total: this.totalPrice,
      status: 'Confirmed',
      bookedOn: new Date().toLocaleDateString()
    };

    // 1. Aadhi localStorage madhe save - lagech disayla
    const old = JSON.parse(localStorage.getItem('myBookings') || '[]');
    old.push(newBooking);
    localStorage.setItem('myBookings', JSON.stringify(old));

    // 2. Mag BACKEND madhe pan save - permanent sathi!
    this.http.post('https://carshop-cazy.onrender.com/api/bookings', newBooking).subscribe({
      next: () => { console.log('Backend la save zali!'); },
      error: () => { console.log('Backend band aahe, pan localStorage madhe aahe'); }
    });

    this.booked = true;
  }
}