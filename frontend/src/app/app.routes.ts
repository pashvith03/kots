import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DealerDashboardComponent } from './components/dealer-dashboard/dealer-dashboard.component';
import { ResidentDashboardComponent } from './components/resident-dashboard/resident-dashboard.component';
import { authGuard, adminGuard, residentGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'dealer-dashboard', 
    component: DealerDashboardComponent,
    canActivate: [adminGuard]
  },
  { 
    path: 'resident-dashboard', 
    component: ResidentDashboardComponent,
    canActivate: [residentGuard]
  },
  { path: '**', redirectTo: '/login' }
];
