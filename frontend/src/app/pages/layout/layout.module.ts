import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { Layout } from './layout';

@NgModule({
  declarations: [Layout],
  imports: [MaterialModule, RouterModule],
  exports: [Layout],
})
export class LayoutModule {}
