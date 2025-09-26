import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { ToastrModule } from 'ngx-toastr';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { TokenInterceptor } from './Interceptor/token-interceptor';
import { ErrorInterceptor } from './Interceptor/error-interceptor-interceptor';


import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';
import { UserGuard } from './guards/user-guard';
import { AuthModule } from './pages/auth/auth.module';
import { AdminDashbordModule } from './pages/admin-dashbord/admin-dashbord.module';
import { ProductsModule } from './pages/products/products.module';
import { OrdersModule } from './pages/orders/orders.module';
import { UserDashbordModule } from './pages/user-dashbord/user-dashbord.module';
import { UserOrdersModule } from './pages/user-orders/user-orders.module';
import { UserProductsModule } from './pages/user-products/user-products.module';
import { LayoutModule } from './pages/layout/layout.module';
import { ProductDialogModule } from './pages/product-dialog/product-dialog.module';
import { OrderDialogModule } from './pages/order-dialog/order-dialog.module';
import { ConfirmDialogModule } from './shared/confirm-dialog/confirm-dialog.module';
import { MaterialModule } from './shared/material.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    MaterialModule,
    AuthModule,
    AdminDashbordModule,
    ProductsModule,
    OrdersModule,
    UserDashbordModule,
    UserOrdersModule,
    UserProductsModule,
    LayoutModule,
    ProductDialogModule,
    OrderDialogModule,
    ConfirmDialogModule,
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
      progressBar: false,
      closeButton: false,
      enableHtml: false,
      tapToDismiss: true,
      iconClasses: {
        error: '',
        info: '',
        success: '',
        warning: ''
      }
    })
  ],
  providers: [
    AuthGuard,
    AdminGuard,
    UserGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
