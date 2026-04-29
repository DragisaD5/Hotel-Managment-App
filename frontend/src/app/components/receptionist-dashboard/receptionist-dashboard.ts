import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomService, Room } from '../../services/room.service';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-receptionist-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './receptionist-dashboard.html',
  styleUrl: './receptionist-dashboard.scss'
})
export class ReceptionistDashboardComponent implements OnInit, OnDestroy {
  rooms: Room[] = [];
  filteredRooms: Room[] = [];
  currentFilter: 'All' | 'Free' | 'Occupied' | 'Cleaning' | 'Dirty' = 'All';
  
  totalRooms = 0;
  availableRooms = 0;
  occupiedRooms = 0;

  isCheckingIn = false;
  selectedRoom: Room | null = null;
  guestName = '';

  private subscription!: Subscription;

  constructor(private roomService: RoomService) {}

  ngOnInit() {
    
    this.subscription = this.roomService.rooms$.subscribe(data => {
      this.rooms = data;
      this.calculateStats();
      this.applyFilter(this.currentFilter);
    });
  }

  ngOnDestroy() {
    if (this.subscription) this.subscription.unsubscribe();
  }

  calculateStats() {
    this.totalRooms = this.rooms.length;
    this.availableRooms = this.rooms.filter(r => r.status === 'Free').length;
    this.occupiedRooms = this.rooms.filter(r => r.status === 'Occupied').length;
  }

  applyFilter(filter: 'All' | 'Free' | 'Occupied' | 'Cleaning' | 'Dirty') {
    this.currentFilter = filter;
    if (filter === 'All') {
      this.filteredRooms = this.rooms;
    } else if (filter === 'Cleaning') {
      this.filteredRooms = this.rooms.filter(r => r.status === 'In Progress');
    } else {
      this.filteredRooms = this.rooms.filter(r => r.status === filter);
    }
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'Free': return 'status-free';
      case 'Occupied': return 'status-occupied';
      case 'In Progress': return 'status-cleaning';
      case 'Dirty': return 'status-dirty';
      default: return '';
    }
  }

  openCheckIn(room: Room) {
    this.selectedRoom = room;
    this.isCheckingIn = true;
    this.guestName = '';
  }

  cancelCheckIn() {
    this.isCheckingIn = false;
    this.selectedRoom = null;
  }

  async confirmCheckIn() {
    if (this.selectedRoom && this.guestName) {
      await this.roomService.updateRoomStatus(this.selectedRoom.number, 'Occupied');
      this.isCheckingIn = false;
      this.selectedRoom = null;
    }
  }

  async checkOut(room: Room) {
    await this.roomService.updateRoomStatus(room.number, 'Dirty');
  }
}
