import { Component } from '@angular/core';

@Component({
  selector: 'app-cars',
  templateUrl: './cars.component.html',
  styleUrls: ['./cars.component.css']
})
export class CarsComponent {
  cars = [
    { name: 'Mahindra XUV700', price: 2499, img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800', type: 'SUV', seats: 7, fuel: 'Diesel', rating: 4.8 },
    { name: 'Tata Nexon', price: 1799, img: 'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=800', type: 'SUV', seats: 5, fuel: 'Petrol', rating: 4.7 },
    { name: 'Maruti Swift', price: 1299, img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800', type: 'Hatchback', seats: 5, fuel: 'Petrol', rating: 4.6 },
    { name: 'Hyundai Creta', price: 2199, img: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800', type: 'SUV', seats: 5, fuel: 'Diesel', rating: 4.7 },
    { name: 'Honda City', price: 1999, img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800', type: 'Sedan', seats: 5, fuel: 'Petrol', rating: 4.8 },
    { name: 'Mahindra Thar', price: 2799, img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800', type: 'SUV', seats: 4, fuel: 'Diesel', rating: 4.9 },
  ];
}