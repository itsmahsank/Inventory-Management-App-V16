import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { Orders } from './orders';

@NgModule({
  declarations: [Orders],
  imports: [MaterialModule, RouterModule],
  exports: [Orders]
})
export class OrdersModule {}


