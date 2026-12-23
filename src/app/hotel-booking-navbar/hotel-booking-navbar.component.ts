import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../_service/auth.service';
@Component({
  selector: 'app-hotel-booking-navbar',
  imports: [CommonModule],
  templateUrl: './hotel-booking-navbar.component.html',
  styleUrl: './hotel-booking-navbar.component.scss'
})
export class HotelBookingNavbarComponent implements OnInit{
  constructor(public auth:AuthService){}
  user = {localId:'', displayName:'User'};
  ngOnInit(): void {
    if(this.auth.isAuthenticated()){
      this.auth.detail().subscribe({
        next:data=>{
          this.user.localId = data.users[0].localId;
          this.user.displayName = data.users[0].displayName;
        }
      })
    }
  }
  logout(){
    this.auth.removeToken();
    this.auth.canAccess();
  }
}
