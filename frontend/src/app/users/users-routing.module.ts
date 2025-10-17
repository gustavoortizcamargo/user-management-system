import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserRegisterComponent } from './user-register/user-register.component';
import { AuthGuard } from '../core/guards/auth.guard';

const routes: Routes = [
  { path: 'list', component: UserListComponent, canActivate: [AuthGuard] },
  { path: 'register', component: UserRegisterComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
