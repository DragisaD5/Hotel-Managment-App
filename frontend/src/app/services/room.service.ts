import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Room {
  number: string;
  type: string;
  status: 'Free' | 'Occupied' | 'In Progress' | 'Dirty';
  isVip?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  
  private roomsSubject = new BehaviorSubject<Room[]>([
    { number: '101', type: 'Single', status: 'Free' },
    { number: '102', type: 'Double', status: 'Occupied' },
    { number: '103', type: 'Suite', status: 'In Progress', isVip: true },
    { number: '104', type: 'Single', status: 'Dirty' },
    { number: '201', type: 'Double', status: 'Free', isVip: true },
    { number: '202', type: 'Single', status: 'Dirty' },
  ]);
  public rooms$: Observable<Room[]> = this.roomsSubject.asObservable();

  constructor() { }

  
  updateRoomStatus(roomNumber: string, newStatus: Room['status']): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentRooms = this.roomsSubject.value;
        const index = currentRooms.findIndex(r => r.number === roomNumber);
        if (index !== -1) {
          currentRooms[index].status = newStatus;
          this.roomsSubject.next([...currentRooms]);
        }
        resolve();
      }, 800);
    });
  }
}
