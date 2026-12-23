import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, NgForm} from '@angular/forms'; // for forms
import { Router,RouterModule ,ActivatedRoute} from '@angular/router'; //routernavigation
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component"; //component
import { AuthService } from '../_service/auth.service';

import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app.component';

bootstrapApplication(AppComponent, {
  providers: [ provideHttpClient(withInterceptorsFromDi())]
});
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule,
             HotelBookingNavbarComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{
  loading=false;
  errorMessage='';
  successMessage=false;
  userDetails= {
    username:'',
    email:'',
    password:''
  };
  constructor(private router : Router,private auth:AuthService){}
  // for password function
  showPassword =false;
  togglePassword(){
    this.showPassword=!this.showPassword;
  }
  //after login submit
  loginSubmit(form:NgForm){
    this.loading=true;
    // console.log(form.value);
    //this.router.navigate(['/hotelbooking']);
    this.auth.login(this.userDetails.email,this.userDetails.password)
    .subscribe({
      next:data=>{
        //store token
        this.auth.storeToken(data.idToken);
        this.successMessage=true;
        this.errorMessage ="";
        this.auth.canAuthenticate();
        // console.log("login token stored ",data.idToken);
        // console.log("login process completed");
      },error:data=>{
        if(data.error.error.message == "INVALID_LOGIN_CREDENTIALS"){
          this.errorMessage ="Invalid Credentials!";
        }else{
          this.errorMessage ="Unknown Error Occured!";
        }
          this.successMessage=false;
      }
    }).add(()=>{
      this.loading=false;
    })
  }
  ngOnInit(): void {
     this.auth.canAuthenticate();
  }

}
