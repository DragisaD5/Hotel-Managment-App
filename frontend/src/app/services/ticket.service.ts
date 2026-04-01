import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Ticket {
  id: string;
  room: string;
  category: string;
  issue: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  resolutionNotes: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  
  private ticketsSubject = new BehaviorSubject<Ticket[]>([
    { id: 'TKT-001', room: '101', category: 'Plumbing', issue: 'Leaking faucet in bathroom', status: 'Open', resolutionNotes: '', createdAt: new Date() },
    { id: 'TKT-002', room: '202', category: 'Electrical', issue: 'Light bulb broken', status: 'In Progress', resolutionNotes: '', createdAt: new Date(Date.now() - 86400000) }
  ]);
  public tickets$: Observable<Ticket[]> = this.ticketsSubject.asObservable();

  constructor() { }

  
  createTicket(room: string, category: string, issue: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentTickets = this.ticketsSubject.value;
        const newTicket: Ticket = {
          id: `TKT-${(currentTickets.length + 1).toString().padStart(3, '0')}`,
          room,
          category,
          issue,
          status: 'Open',
          resolutionNotes: '',
          createdAt: new Date()
        };
        this.ticketsSubject.next([newTicket, ...currentTickets]);
        resolve();
      }, 1000);
    });
  }

  
  updateTicket(updatedTicket: Ticket): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentTickets = this.ticketsSubject.value;
        const index = currentTickets.findIndex(t => t.id === updatedTicket.id);
        if (index !== -1) {
          currentTickets[index] = updatedTicket;
          this.ticketsSubject.next([...currentTickets]);
        }
        resolve();
      }, 500);
    });
  }
}
