import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  cars: any[] = [
    { name: 'Mahindra XUV700', price: 2499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe1snZnUzNxqMCjNX8iiC13tnfFzjwacdRvi9OSHx51w&s=10', seats: 7, fuel: 'Diesel', rating: 4.8 },
    { name: 'Tata Nexon', price: 1799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyaq7NyA9keggoPDbz3AosUPoCAbgY_QP7fK0u8ev2QGCbxnOMeF7zfXk&s=10', seats: 5, fuel: 'Petrol', rating: 4.7 },
    { name: 'Maruti Swift', price: 1299, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ8pqmiGzJJjn2lzIwRV8ipG0G0XZWS8SdKEQV7uA5tA&s=10', seats: 5, fuel: 'Petrol', rating: 4.6 },
    { name: 'Mahindra Thar', price: 2799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR5l8qbK1fcsWfLFbpKHCqHR9Ccxxigux8S9ZOW6-6hQ&s=10', seats: 4, fuel: 'Diesel', rating: 4.9 },
    { name: 'Ford EcoSport', price: 1899, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyNSGHaclnSwgxNGL5eO5HKOMGlTfxzwjMkfTw25G25Q&s=10', seats: 5, fuel: 'Petrol', rating: 4.6 },
    { name: 'Maruti Baleno', price: 1499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUTCsqu9-Y9_aPKnO_KvQG1xRbnJekgEtGGeW6Tvsq-g&s=10', seats: 5, fuel: 'Petrol', rating: 4.5 },
    { name: 'BMW 3 Series', price: 5999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFyIEgZ3u8ZTQYci142EgK8SGryipZfWyk8k-GUIUXZw&s=10', seats: 5, fuel: 'Petrol', rating: 4.9 },
    { name: 'Toyota Fortuner', price: 3999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReGx3YcLO5OFq108r6NHUCm8MX0SYK-FhsTMXbTuXrYA&s=10', seats: 7, fuel: 'Diesel', rating: 4.8 },
    { name: 'Mahindra Scorpio', price: 2699, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4ZjwinT3zGyWfAioNY9U_s-DxLTf6tjncdJNvguludg&s=10', seats: 7, fuel: 'Diesel', rating: 4.7 },
    { name: 'Maruti Alto 800', price: 899, img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/MHV_Maruti_Suzuki_800_01.jpg/330px-MHV_Maruti_Suzuki_800_01.jpg', seats: 5, fuel: 'Petrol', rating: 4.4 },
    { name: 'Hyundai Creta', price: 2199, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS7fEt4cXR8TlBcrIFVSTlF9h3U74wqoX5IYpYEO86zg&s=10', seats: 5, fuel: 'Diesel', rating: 4.7 },
  ];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    // Aata aadhi static dakhvel, mag backend madhe asel tar backend cha gheil
    // Mhanje kadhich 0 disnar nahi!
    this.http.get<any[]>('https://carshop-cazy.onrender.com/api/cars').subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.cars = data;
        }
      },
      error: (err) => {
        console.log('Backend error, static dakhavto');
      }
    });
  }
}