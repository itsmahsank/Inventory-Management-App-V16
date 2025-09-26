import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../material.module';
import { ConfirmDialog } from './confirm-dialog';

@NgModule({
  declarations: [ConfirmDialog],
  imports: [MaterialModule, RouterModule],
  exports: [ConfirmDialog]
})
export class ConfirmDialogModule {}


