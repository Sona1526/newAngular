import { Component } from '@angular/core';
import {RouterModule, Routes } from '@angular/router';
import { provideRouter, withDisabledInitialNavigation } from '@angular/router';
import { MyprojectsComponent } from './myprojects/myprojects.component';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { HotelbookingComponent } from './hotelbooking/hotelbooking.component';
import { HotelsComponent } from './hotels/hotels.component';
import { HoteldetailsComponent } from './hoteldetails/hoteldetails.component';
import { BookingPageComponent } from './booking-page/booking-page.component';
import { BookingConfirmationComponent } from './booking-confirmation/booking-confirmation.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  {path:'' , component:HomeComponent},
  {path:'register' , component:RegisterComponent},
  {path:'login' , component:LoginComponent},
  {path:'myprojects' , component:MyprojectsComponent},
  {path:'hotelbooking' , component:HotelbookingComponent},
  {path:'hotels' , component:HotelsComponent},
  {path:'hotelDetails/:id' , component:HoteldetailsComponent},
  {path:'booking' , component:BookingPageComponent},
  {path:'booking-confirmation' , component:BookingConfirmationComponent}
];
