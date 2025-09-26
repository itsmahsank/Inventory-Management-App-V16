import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { OrderDialog } from './order-dialog';

@NgModule({
  declarations: [OrderDialog],
  imports: [MaterialModule, RouterModule],
  exports: [OrderDialog]
})
export class OrderDialogModule {}


