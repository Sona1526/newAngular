import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, NgForm} from '@angular/forms';
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component";
import { Router,RouterModule ,ActivatedRoute} from '@angular/router';
import { AuthService } from '../_service/auth.service';

import { provideHttpClient, withInterceptorsFromDi  } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app.component';

bootstrapApplication(AppComponent, {
  providers: [ provideHttpClient(withInterceptorsFromDi())]
});
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule,
             HotelBookingNavbarComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit{
  loading=false;
  errorMessage='';
  successMessage=false;
  userDetails= {
    username:'',
    email:'',
    password:''
  };
  // for password show hide function
  showPassword = false;
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  //after submission
  registerForm(form:NgForm){
    this.loading=true;
    //call register auth service
    this.auth
      .register(this.userDetails.username,this.userDetails.email,this.userDetails.password)
      .subscribe({
        next:data=>{
          //store token from response data
          this.successMessage = true;
          this.auth.storeToken(data.idToken);
          this.auth.canAuthenticate();
          //console.log("register token : " ,data.idToken);
          //console.log(form.value);
          //this.router.navigate(['/hotelbooking']);
        },
        error:data=>{
          if(data.error.error.message == "INVALID_EMAIL"){
            this.errorMessage = "Invalid Email";
          }else if(data.error.error.message == "EMAIL_EXISTS"){
              this.errorMessage ="Already this email Exists";
          }else{
             this.errorMessage ="Unkonown Error Occured";
          }
        }
      }).add(()=>{
        this.loading=false;
        //console.log("register completed");
      })
  }
  ngOnInit(): void {
     this.auth.canAuthenticate();
  }
  //constructor =>for router navigation =>
  constructor(private auth:AuthService, private router:Router){}
}
