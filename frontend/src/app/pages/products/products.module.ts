import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { Products } from './products';

@NgModule({
  declarations: [Products],
  imports: [MaterialModule, RouterModule],
  exports: [Products],
})
export class ProductsModule {}
