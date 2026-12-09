import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cars.html',
  styleUrls: ['./cars.css']
})
export class CarsComponent implements OnInit {
  filter = 'all';

  // Tujhe 30 cars - he kadhich janar nahi, he base aahe!
  cars: any[] = [
    { name: 'Mahindra Thar', price: 2799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRnxp8v2z5k06u3JEU1Yf7HPwraSNR-Aft4gOALvpyzQ&s=10', seats: 4, fuel: 'Diesel', rating: 4.9, category: 'suv' },
    { name: 'Honda City', price: 1999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKBQ6DJBTLxODNlYH83vo6qwMRXk3ApxYbqyE6HDy6RQ&s=10', seats: 5, fuel: 'Petrol', rating: 4.7, category: 'sedan' },
    { name: 'Maruti Swift', price: 1299, img: 'https://www.indiacarnews.com/wp-content/uploads/2022/12/2023-Maruti-Swift-Features.jpg', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'hatchback' },
    { name: 'BMW 3 Series', price: 5999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtkPLPi5O9bb_wxAM8HBKCgc99TuMrdXvTdgMDoCGwWQ&s=10', seats: 5, fuel: 'Petrol', rating: 4.9, category: 'sedan' },
    { name: 'Toyota Innova Crysta', price: 3499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMX92k0wNk1eIUqCDMauldO-9UuBQwXXM68X7Zo-O4C_wYVvhTMDtA5_k&s=10', seats: 7, fuel: 'Diesel', rating: 4.8, category: 'suv' },
    { name: 'Mahindra XUV700', price: 2499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe1snZnUzNxqMCjNX8iiC13tnfFzjwacdRvi9OSHx51w&s=10', seats: 7, fuel: 'Diesel', rating: 4.8, category: 'suv' },
    { name: 'Tata Nexon', price: 1799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyaq7NyA9keggoPDbz3AosUPoCAbgY_QP7fK0u8ev2QGCbxnOMeF7zfXk&s=10', seats: 5, fuel: 'Petrol', rating: 4.7, category: 'suv' },
    { name: 'Mahindra Scorpio', price: 2699, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4ZjwinT3zGyWfAioNY9U_s-DxLTf6tjncdJNvguludg&s=10', seats: 7, fuel: 'Diesel', rating: 4.7, category: 'suv' },
    { name: 'Toyota Fortuner', price: 3999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReGx3YcLO5OFq108r6NHUCm8MX0SYK-FhsTMXbTuXrYA&s=10', seats: 7, fuel: 'Diesel', rating: 4.8, category: 'suv' },
    { name: 'Hyundai Creta', price: 2199, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS7fEt4cXR8TlBcrIFVSTlF9h3U74wqoX5IYpYEO86zg&s=10', seats: 5, fuel: 'Diesel', rating: 4.7, category: 'suv' },
    { name: 'Maruti Baleno', price: 1499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUTCsqu9-Y9_aPKnO_KvQG1xRbnJekgEtGGeW6Tvsq-g&s=10', seats: 5, fuel: 'Petrol', rating: 4.5, category: 'hatchback' },
    { name: 'Maruti Alto 800', price: 899, img: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/MHV_Maruti_Suzuki_800_01.jpg/330px-MHV_Maruti_Suzuki_800_01.jpg', seats: 5, fuel: 'Petrol', rating: 4.4, category: 'hatchback' },
    { name: 'Ford EcoSport', price: 1899, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyNSGHaclnSwgxNGL5eO5HKOMGlTfxzwjMkfTw25G25Q&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'suv' },
    { name: 'Kia Seltos', price: 2299, img: 'https://www.kia.com/content/dam/kia2/in/en/our-vehicles/new-seltos/showroom/section/section_2_1.png', seats: 5, fuel: 'Petrol', rating: 4.7, category: 'suv' },
    { name: 'Hyundai i20', price: 1399, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRd0XFbvIkGIBsriYzJ8Fw2-cQ96tVV22296a89fQbeonxqknh9teJ4x6G&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'hatchback' },
    { name: 'Tata Punch', price: 1599, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNw0Y21sHqTpXtODrT_7xlyxMNl8DTqRB3_fGk1dDgktRP4Ni94bWrOs8&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'suv' },
    { name: 'Mahindra Bolero', price: 1899, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT394ANq8SsDYXXr1p8LE5Z7pKLdhPfkWfnA4HQHh2LXQ&s=10', seats: 7, fuel: 'Diesel', rating: 4.5, category: 'suv' },
    { name: 'Honda Amaze', price: 1699, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGyZpmI4H_6xqj8WZ0Clr6EwTp9HFId5EyGfN5H_st7i_fBVy02WIeIpWa&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'sedan' },
    { name: 'Maruti Dzire', price: 1499, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQifoLavaR51W-psbNUuh3YRy3eWfE0KXuNWlKV0OmhQQ&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'sedan' },
    { name: 'Maruti Brezza', price: 1999, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDA9tNIv8ui5v1XiGClkqKsgvBa5kjU936U7HvYwtjhg&s=10', seats: 5, fuel: 'Petrol', rating: 4.7, category: 'suv' },
    { name: 'Maruti Ertiga', price: 2199, img: 'https://imgd.aeplcdn.com/1920x1080/n/cw/ec/115777/ertiga-exterior-left-side-view.jpeg?isig=0&q=80&q=80', seats: 7, fuel: 'Petrol', rating: 4.7, category: 'suv' },
    { name: 'Hyundai Verna', price: 2099, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfL5yC2WMLePEEAnpqF8hbBOl4I9NsWLkyfiKzwpR2pw&s=10', seats: 5, fuel: 'Petrol', rating: 4.7, category: 'sedan' },
    { name: 'Tata Altroz', price: 1499, img: 'https://cdn-s3.autocarindia.com/legacy/cdni/Galleries/20250522033443_New_Tata_Altroz_Front_Quarter_Static.jpg?w=728&q=75&fm=auto', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'hatchback' },
    { name: 'Kia Sonet', price: 1899, img: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Sonet/11411/1782132032079/front-left-side-47.jpg', seats: 5, fuel: 'Diesel', rating: 4.6, category: 'suv' },
    { name: 'Volkswagen Polo', price: 1599, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNwJLpRzriaRrc-FWjIBOAA89f3cfCn_LbngmuaCRtHGnv3EoUHM7yDrM&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'hatchback' },
    { name: 'Hyundai Venue', price: 1799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQijuWwg86Mdz_HYciXimiMRuEVASCeq-f7VTG_uEMJQg&s=10', seats: 5, fuel: 'Petrol', rating: 4.6, category: 'suv' },
    { name: 'Toyota Etios', price: 1599, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTanr_DgQPZ-wAaXoetRmIZ3hpk6qVcaE9F1XTaQXOkvQ&s=10', seats: 5, fuel: 'Petrol', rating: 4.5, category: 'sedan' },
    { name: 'Skoda Slavia', price: 2399, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYL-BfbWBGJI8qD7HrvLwIexz9VZBwo3GzVxHKeTLfWw&s=10', seats: 5, fuel: 'Petrol', rating: 4.8, category: 'sedan' },
    { name: 'Mahindra XUV300', price: 1899, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdK_8dr4KdUqdwuZvk6AU1UX9OCqkNwynI8fpFoFEcIA&s=10', seats: 5, fuel: 'Diesel', rating: 4.6, category: 'suv' },
    { name: 'Tata Tiago', price: 1099, img: 'https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/Tata%20Tiago%20EV%20Ownership%20review.jpg', seats: 5, fuel: 'Petrol', rating: 4.5, category: 'hatchback' }
  ];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    // Backend madhun nave cars aale tar FAKT ADD karnar, june delete nahi karnar!
    this.http.get<any[]>('https://carshop-cazy.onrender.com/api/cars').subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          data.forEach((bCar: any) => {
            const alreadyExists = this.cars.some(c => c.name === bCar.name);
            if (!alreadyExists) {
              this.cars.push({
                name: bCar.name,
                price: bCar.price,
                img: bCar.img || bCar.image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR5l8qbK1fcsWfLFbpKHCqHR9Ccxxigux8S9ZOW6-6hQ&s=10',
                seats: bCar.seats || 5,
                fuel: bCar.fuel || 'Petrol',
                rating: bCar.rating || 4.8,
                category: bCar.category || 'suv'
              });
            }
          });
        }
      },
      error: () => { /* Backend band asel tar kahi nahi, static 30 disatilch */ }
    });
  }

  get filteredCars() {
    if (this.filter === 'all') return this.cars;
    return this.cars.filter(c => c.category === this.filter);
  }
}