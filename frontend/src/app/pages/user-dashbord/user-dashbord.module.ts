import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { UserDashbord } from './user-dashbord';

@NgModule({
  declarations: [UserDashbord],
  imports: [MaterialModule, RouterModule],
  exports: [UserDashbord]
})
export class UserDashbordModule {}


