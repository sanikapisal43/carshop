import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './car-details.html',
  styleUrls: ['./car-details.css']
})
export class CarDetailsComponent {
  // Tujhe 4 photos - tashech thevle, ek pan kadhla nahi!
  gallery = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe1snZnUzNxqMCjNX8iiC13tnfFzjwacdRvi9OSHx51w&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS7fEt4cXR8TlBcrIFVSTlF9h3U74wqoX5IYpYEO86zg&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReGx3YcLO5OFq108r6NHUCm8MX0SYK-FhsTMXbTuXrYA&s=10',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4ZjwinT3zGyWfAioNY9U_s-DxLTf6tjncdJNvguludg&s=10'
  ];

  selectedImg = this.gallery[0];

  // Booking sathi dates
  pickupDate = '';
  returnDate = '';

  car = { name: 'Mahindra XUV700 AX7', price: 2499, seats: 7, fuel: 'Diesel' };

  constructor(private router: Router) { }

  bookNow() {
    // Konti car book kartoy te Booking page la kalavnyasathi save karto
    localStorage.setItem('selectedCar', JSON.stringify(this.car));
    localStorage.setItem('pickupDate', this.pickupDate);
    localStorage.setItem('returnDate', this.returnDate);
    this.router.navigate(['/booking']);
  }
}