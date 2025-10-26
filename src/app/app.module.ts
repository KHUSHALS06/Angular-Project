import { NgModule, Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CardsComponent } from './cards/cards.component';
import { NavbarComponent } from './navbar/navbar.component';
import { CustomPipe } from './pipes/custom.pipe';
import { FilterProductsPipe } from './pipes/filter-products.pipe';
import { AddProductsComponent } from './add-products/add-products.component';
import { FooterComponent } from './footer/footer.component';
import {HttpClientModule} from '@angular/common/http';
import { AboutUsComponent } from './about-us/about-us.component';
import { RouterModule,Routes } from '@angular/router';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProductComponent } from './product/product.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { PersonalComponent } from './my-profile/personal/personal.component';
import { AddressComponent } from './my-profile/address/address.component';


const routes: Routes = [
  {
    path:'home',
    component: CardsComponent,
  },
  {
    path: 'about-us',
    component: AboutUsComponent
  },
    {
    path: 'not-found',
    component: NotFoundComponent
  },
  {
    path: 'product',
    component: ProductComponent
  },
  {
    path:'',
    redirectTo:'home',
    pathMatch:'full'
  },
  {
    path: 'product/:id',
    component: ProductComponent
  },
  {
    path:'profile',
    
    component:MyProfileComponent,
    children:[
      {
        path :'personal',
        component :PersonalComponent
      },
      {
        path:'address',
        component:AddProductsComponent
      },
      {
        path: '',
        redirectTo: 'personal',
        pathMatch: 'full'
      }
    ]
  },
  {
    path:"**", //wild card
    redirectTo:'not-found'
  }
]
@NgModule({
  declarations: [
    AppComponent,
    CardsComponent,
    NavbarComponent,
    CustomPipe,
    FilterProductsPipe,
    AddProductsComponent,
    FooterComponent,
    AboutUsComponent,
    NotFoundComponent,
    ProductComponent,
    MyProfileComponent,
    PersonalComponent,
    AddressComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
