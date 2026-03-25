import { Routes } from '@angular/router';
import { GuestPortalComponent } from './components/guest-portal/guest-portal';
import { LoginComponent } from './components/login/login';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { ReceptionistDashboardComponent } from './components/receptionist-dashboard/receptionist-dashboard';
import { HousekeepingDashboardComponent } from './components/housekeeping-dashboard/housekeeping-dashboard';
import { MaintenanceDashboardComponent } from './components/maintenance-dashboard/maintenance-dashboard';
import { authGuard } from './guards/auth.guard';


export const routes: Routes = [
    { path: '', component: GuestPortalComponent, pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'admin', component: AdminDashboardComponent, canActivate: [authGuard] },
    { path: 'receptionist', component: ReceptionistDashboardComponent, canActivate: [authGuard] },
    { path: 'housekeeping', component: HousekeepingDashboardComponent, canActivate: [authGuard] },
    { path: 'maintenance', component: MaintenanceDashboardComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: '/' }
];
