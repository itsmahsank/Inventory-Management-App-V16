import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { AdminDashbord } from './admin-dashbord';

@NgModule({
  declarations: [AdminDashbord],
  imports: [MaterialModule, RouterModule],
  exports: [AdminDashbord]
})
export class AdminDashbordModule {}


