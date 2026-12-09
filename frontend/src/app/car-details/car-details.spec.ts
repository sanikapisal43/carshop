import { Component } from '@angular/core';

@Component({
  selector: 'app-car-details',
  templateUrl: './car-details.component.html',
  styleUrls: ['./car-details.component.css']
})
export class CarDetailsComponent {
  startDate = '2026-12-10';
  endDate = '2026-12-12';
  pricePerDay = 2499;
  delivery = 199;
  insurance = 299;

  get days() {
    const s = new Date(this.startDate).getTime();
    const e = new Date(this.endDate).getTime();
    const d = Math.ceil((e - s) / (1000 * 60 * 60 * 24));
    return d > 0 ? d : 1;
  }

  get total() {
    return this.days * this.pricePerDay + this.delivery + this.insurance;
  }

  bookNow() {
    alert('Booking Confirmed! Total: ₹' + this.total);
  }
}