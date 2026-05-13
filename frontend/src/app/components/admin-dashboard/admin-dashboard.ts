import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'Active' | 'On Leave';
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboardComponent {
  employees: Employee[] = [
    { id: 'EMP-001', name: 'Johann Strauss', role: 'General Manager', department: 'Management', status: 'Active' },
    { id: 'EMP-002', name: 'Maria von Trapp', role: 'Head Receptionist', department: 'Front Desk', status: 'Active' },
    { id: 'EMP-003', name: 'Wolfgang Mozart', role: 'Head of Maintenance', department: 'Facilities', status: 'On Leave' },
    { id: 'EMP-004', name: 'Franz Schubert', role: 'Housekeeping Manager', department: 'Housekeeping', status: 'Active' }
  ];

  isAddingEmployee = false;
  isLoading = false;
  newEmployee: Partial<Employee> = { status: 'Active' };

  toggleAddEmployee() {
    this.isAddingEmployee = !this.isAddingEmployee;
    this.newEmployee = { status: 'Active' };
  }

  
  async addEmployee() {
    if (this.newEmployee.name && this.newEmployee.role && this.newEmployee.department) {
      this.isLoading = true;
      
      await new Promise(resolve => setTimeout(resolve, 800)); 
      
      const emp: Employee = {
        id: `EMP-00${this.employees.length + 1}`,
        name: this.newEmployee.name,
        role: this.newEmployee.role,
        department: this.newEmployee.department,
        status: 'Active'
      };
      
      this.employees = [...this.employees, emp];
      this.isAddingEmployee = false;
      this.isLoading = false;
    }
  }

  
  async deleteEmployee(id: string) {
    this.isLoading = true;
    await new Promise(resolve => setTimeout(resolve, 500)); 
    this.employees = this.employees.filter(e => e.id !== id);
    this.isLoading = false;
  }
}
