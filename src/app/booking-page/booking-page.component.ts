import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForm, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component";
import { HotelBookingFooterComponent } from "../hotel-booking-footer/hotel-booking-footer.component";
import { OnInit } from '@angular/core';
import { Hotel } from '../data/hotel.model';
import { datas } from '../data/hotel-data';
@Component({
  selector: 'app-booking-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, HotelBookingNavbarComponent, HotelBookingFooterComponent],
  templateUrl: './booking-page.component.html',
  styleUrl: './booking-page.component.scss'
})
export class BookingPageComponent implements OnInit{
  detail:Hotel|undefined;
  hotelList:Hotel[]=datas;
  bookingDetails = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city:'',
    state:'',
    pincode:'',
    country: '',
    specialRequests: ''
  };

  //star
  getStars(count:number | undefined): any[] {
    const validRating =Math.floor(Number(count));
    return Array(validRating);
  }
  constructor(private route: ActivatedRoute, private router: Router) {}
  roomNameNos:any[]=[];
  totalRooms :number=0;
  totalPrice :number=0;
  searchedinput:any[]=[];
  today:string | undefined;
  tomorrow:string | undefined;
  roomDetail:any=[];
  totPrice:number=0;
  ngOnInit(): void {
    let totPrice=0;
    //get dates from localstorage
    const storedInputs = localStorage.getItem('searchedinputs');
    if (storedInputs) {
      this.searchedinput = JSON.parse(storedInputs);
      console.log(this.searchedinput);
      this.today=this.searchedinput[0].checkin;
      this.tomorrow=this.searchedinput[0].checkout;
    }else{ //get todayand tommorow
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      this.today=this.formatDate(today);
      this.tomorrow=this.formatDate(tomorrow);
    }
    const storedData = localStorage.getItem('roomNameNos');
    if (storedData) {
      this.roomNameNos = JSON.parse(storedData);
      console.log(this.roomNameNos);
    }
    this.detail=this.hotelList?.find(hotel=>hotel.id ===this.roomNameNos[0].roomId );

    this.roomDetail = this.hotelList?.map(hotel => {
        const matchedRooms = hotel.roomTypes.filter(rt =>
        this.roomNameNos.some(room => hotel.id === room.roomId && rt.id === room.roomTypeId));
      if (matchedRooms.length > 0) {
        // Calculate total price for this hotel’s matched rooms
        const hotelTotal = matchedRooms.reduce((sum, room) => {
          const matchingRoom = this.roomNameNos.find(r => hotel.id === r.roomId && r.roomTypeId === room.id);
          const roomsBooked = Number(matchingRoom?.roomsBooked ?? 0);
          const offerPrice = room.roomPrice * (1 - room.offerPrice / 100);
          return sum + (offerPrice * roomsBooked);
        }, 0);
           this.totPrice += hotelTotal;

      }


      return matchedRooms.length > 0 ? { ...hotel, roomTypes: matchedRooms} : null;
    }).filter(h => h !== null);

    console.log('roomdetail',this.roomDetail);
    console.log("Total Price:", this,totPrice);

    if(this.roomNameNos.length >0){
      this.totalRooms = 0;
      this.totalPrice =0;
      for(let i=0; i<this.roomNameNos.length;i++){
        const booked = this.roomNameNos[i].roomsBooked;
        const bookCount =Number(booked);
        //const offerPrice =
        const price =this.roomNameNos[i].roomOfferPrice;
        const totalRoomPrice = price * booked;
        console.log(totalRoomPrice);
        if(!isNaN(bookCount) && !isNaN(totalRoomPrice)){
          this.totalRooms+=bookCount;
          this.totalPrice+=totalRoomPrice;
        }
      }
      console.log(this.totalPrice);
    }
  }


  customerDetails=[];
  submitBooking(forms: any) {
    if(forms.valid) {
       console.log('Booking Details:', this.bookingDetails);
      localStorage.setItem('customerDetails',JSON.stringify(this.bookingDetails));
      this.router.navigate(['/booking-confirmation']);
    }else {
      alert('Please fill all required fields.');
    }
  }
  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

}

