import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { ProductDialog } from './product-dialog';

@NgModule({
  declarations: [ProductDialog],
  imports: [MaterialModule, RouterModule],
  exports: [ProductDialog]
})
export class ProductDialogModule {}


