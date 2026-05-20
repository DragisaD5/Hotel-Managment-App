import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService, Ticket } from '../../services/ticket.service';
import { Subscription } from 'rxjs';
interface TicketUI extends Ticket {
  isExpanded?: boolean;
}

@Component({
  selector: 'app-maintenance-dashboard',
  imports: [CommonModule],
  templateUrl: './maintenance-dashboard.html',
  styleUrl: './maintenance-dashboard.scss'
})
export class MaintenanceDashboardComponent implements OnInit, OnDestroy {
  tickets: TicketUI[] = [];
  isLoading = false;
  private subscription!: Subscription;

  constructor(private ticketService: TicketService) {}

  ngOnInit() {
    this.subscription = this.ticketService.tickets$.subscribe(data => {
      
      this.tickets = data.map(t => {
        const existing = this.tickets.find(ext => ext.id === t.id);
        return { ...t, isExpanded: existing ? existing.isExpanded : false };
      });
    });
  }

  ngOnDestroy() {
    if (this.subscription) this.subscription.unsubscribe();
  }

  toggleExpand(ticket: TicketUI) {
    ticket.isExpanded = !ticket.isExpanded;
  }

  async claimTask(ticket: TicketUI) {
    this.isLoading = true;
    const updated = { ...ticket, status: 'In Progress' as const };
    delete (updated as any).isExpanded; 
    await this.ticketService.updateTicket(updated);
    this.isLoading = false;
  }

  async markResolved(ticket: TicketUI) {
    this.isLoading = true;
    const updated = { ...ticket, status: 'Resolved' as const, resolutionNotes: 'Resolved by Maintenance Staff' };
    delete (updated as any).isExpanded;
    await this.ticketService.updateTicket(updated);
    this.isLoading = false;
  }
}
