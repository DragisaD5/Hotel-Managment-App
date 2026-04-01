import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../services/ticket.service';

interface Offer {
  id: string;
  title: string;
  price: number;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-guest-portal',
  imports: [CommonModule, FormsModule],
  templateUrl: './guest-portal.html',
  styleUrl: './guest-portal.scss'
})
export class GuestPortalComponent {
  complaint = {
    roomNumber: '',
    category: '',
    description: ''
  };
  submitted = false;
  isLoading = false;

  // --- E-Commerce State ---
  offers: Offer[] = [
    { id: 'off1', title: 'Alpine Hot Stone Massage', price: 120, description: 'Relaxing 60-minute hot stone massage at our award-winning spa.', icon: 'bi-flower1' },
    { id: 'off2', title: 'Private Sauna Booking', price: 80, description: 'Exclusive 2-hour access to the panoramic Alpine sauna.', icon: 'bi-thermometer-sun' },
    { id: 'off3', title: 'Champagne & Strawberries', price: 150, description: 'Premium Dom Pérignon and fresh strawberries delivered to your room.', icon: 'bi-cup-straw' },
    { id: 'off4', title: 'Premium Ski Pass & Gear', price: 200, description: 'All-day lift pass plus elite ski equipment rental.', icon: 'bi-snow' }
  ];
  
  cart: Offer[] = [];
  isCheckoutModalOpen = false;
  isCheckingOut = false;
  purchaseSuccess = false;
  
  checkoutData = {
    roomNumber: '',
    guestName: ''
  };

  constructor(private ticketService: TicketService) {}

  async submitComplaint() {
    if (this.complaint.roomNumber && this.complaint.category && this.complaint.description) {
      this.isLoading = true;
      
      
      await this.ticketService.createTicket(
        this.complaint.roomNumber, 
        this.complaint.category, 
        this.complaint.description
      );
      
      this.isLoading = false;
      this.submitted = true;
      
      setTimeout(() => {
        this.submitted = false;
        this.complaint = { roomNumber: '', category: '', description: '' };
      }, 5000);
    }
  }

  // --- E-Commerce Logic ---
  isInCart(offer: Offer): boolean {
    return this.cart.some(item => item.id === offer.id);
  }

  addToCart(offer: Offer) {
    if (!this.isInCart(offer)) {
      this.cart.push(offer);
    }
  }

  removeFromCart(offer: Offer) {
    const index = this.cart.findIndex(item => item.id === offer.id);
    if (index !== -1) {
      this.cart.splice(index, 1);
    }
  }

  get cartTotal(): number {
    return this.cart.reduce((total, item) => total + item.price, 0);
  }

  openCheckout() {
    this.isCheckoutModalOpen = true;
    this.purchaseSuccess = false;
  }

  closeCheckout() {
    this.isCheckoutModalOpen = false;
  }

  processCheckout() {
    if (this.checkoutData.roomNumber && this.checkoutData.guestName) {
      this.isCheckingOut = true;
      
      // Simulate AJAX purchase
      setTimeout(() => {
        this.isCheckingOut = false;
        this.purchaseSuccess = true;
        this.cart = [];
        this.checkoutData = { roomNumber: '', guestName: '' };
        
        setTimeout(() => {
          this.closeCheckout();
          this.purchaseSuccess = false;
        }, 3000);
      }, 1000);
    }
  }
}
