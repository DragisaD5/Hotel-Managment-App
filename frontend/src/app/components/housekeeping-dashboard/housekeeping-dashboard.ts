import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomService, Room } from '../../services/room.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-housekeeping-dashboard',
  imports: [CommonModule],
  templateUrl: './housekeeping-dashboard.html',
  styleUrl: './housekeeping-dashboard.scss'
})
export class HousekeepingDashboardComponent implements OnInit, OnDestroy {
  rooms: Room[] = [];
  localChanges: Map<string, Room['status']> = new Map();
  isSaving = false;
  hasSaved = false;
  private subscription!: Subscription;

  constructor(private roomService: RoomService) {}

  ngOnInit() {
    this.subscription = this.roomService.rooms$.subscribe(data => {
      
      this.rooms = JSON.parse(JSON.stringify(data));
      this.localChanges.clear();
    });
  }

  ngOnDestroy() {
    if (this.subscription) this.subscription.unsubscribe();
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

  nextRoomState(room: Room) {
    if (room.status === 'Dirty') room.status = 'In Progress';
    else if (room.status === 'In Progress') room.status = 'Free';
    
    this.localChanges.set(room.number, room.status);
    this.hasSaved = false;
  }

  async saveChanges() {
    if (this.localChanges.size > 0) {
      this.isSaving = true;
      
      
      for (const [roomNumber, status] of this.localChanges.entries()) {
        await this.roomService.updateRoomStatus(roomNumber, status);
      }
      
      this.isSaving = false;
      this.hasSaved = true;
      this.localChanges.clear();
      
      setTimeout(() => this.hasSaved = false, 3000);
    }
  }
}
