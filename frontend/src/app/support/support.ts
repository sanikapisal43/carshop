import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-support',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './support.html',
    styleUrl: './support.css',
})
export class SupportComponent {
    name = '';
    phone = '';
    message = '';
    sent = false;

    sendMessage() {
        if (this.name && this.phone && this.message) {
            this.sent = true;
        } else {
            alert('Please fill all fields!');
        }
    }
}