import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router:Router,private http:HttpClient) { }

  //if token available return true else false this can be used by navbar nav visible decision
  isAuthenticated():boolean{
    if(sessionStorage.getItem('token')!==null){
      return true;
    }
    return false;
  }
  canAccess(){
    if(!this.isAuthenticated()){
      this.router.navigate(['/login']);
      console.log(this.isAuthenticated());
    }
  }
  //redirect to
  canAuthenticate(){
    if(this.isAuthenticated()){
      this.router.navigate(['/hotelbooking']);
    }
  }
  //detail
  detail(){
    let token = sessionStorage.getItem('token');
    return this.http
    .post<{users:Array<{localId:string,displayName:string}>}>('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyAbLhsHVZywjXfQLrHcx-YxwFAPrptbAIE',
      {idToken:token}
    )
  }
  //logout
  removeToken(){
    sessionStorage.removeItem('token');
  }

  //register
  register(name:string,email:string,password:string){
    //send data to register api firebase
    return this.http
    .post<{idToken:string}>('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAbLhsHVZywjXfQLrHcx-YxwFAPrptbAIE',
            {displayName:name,email,password}
    );
  }
  storeToken(token:string){
    sessionStorage.setItem('token',token);
  }

  //login
  login(email:string,password:string){
    //send data to login api firebase
    return this.http
    .post<{idToken:string}>('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAbLhsHVZywjXfQLrHcx-YxwFAPrptbAIE',
    {email:email,password:password}
    )
  }
}
