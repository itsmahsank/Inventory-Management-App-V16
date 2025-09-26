import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { UserProducts } from './user-products';

@NgModule({
  declarations: [UserProducts],
  imports: [MaterialModule, RouterModule],
  exports: [UserProducts]
})
export class UserProductsModule {}


