import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { UserOrders } from './user-orders';

@NgModule({
  declarations: [UserOrders],
  imports: [MaterialModule, RouterModule],
  exports: [UserOrders]
})
export class UserOrdersModule {}


