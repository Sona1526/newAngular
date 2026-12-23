import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForm, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Hotel } from '../data/hotel.model';
import { datas } from '../data/hotel-data';
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component";
import { HotelBookingFooterComponent } from "../hotel-booking-footer/hotel-booking-footer.component";

@Component({
  selector: 'app-booking-confirmation',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, HotelBookingNavbarComponent, HotelBookingFooterComponent],
  templateUrl: './booking-confirmation.component.html',
  styleUrl: './booking-confirmation.component.scss'
})
export class BookingConfirmationComponent implements OnInit{
  customerDetails:any;
  bookingDetail:any;
  // for booking dates
  dateDetail:any;
  today:string | undefined;
  tomorrow:string | undefined;
  hotelDetail: Hotel | undefined;
  detail:Hotel|undefined;

  //
  roomNameNos:any[]=[];
  hotelList:Hotel[]=datas;
  roomDetail:any=[];
  totPrice:number=0;
  totalRooms :number=0;
  totalPrice :number=0;
   //star
  getStars(count:number | undefined): any[] {
    const validRating =Math.floor(Number(count));
    return Array(validRating);
  }

  ngOnInit(): void {
     let totPrice=0;
    // getting customer details
    const storedDetails = localStorage.getItem('customerDetails');
    if (storedDetails) {
      this.customerDetails = JSON.parse(storedDetails);
       console.log('Customer Details:', this.customerDetails);
    } else {
      console.error('No customer details found!');
    }
    // getting booking details
   const storedData = localStorage.getItem('roomNameNos');
    if (storedData) {
      this.roomNameNos = JSON.parse(storedData);
      console.log('roomnamenoss', this.roomNameNos);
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

    // remove itemsS
    localStorage.removeItem('receivedMessage');
    //get dates from localstorage
    const storedInputs = localStorage.getItem('searchedinputs');
    if (storedInputs) {
      this.dateDetail = JSON.parse(storedInputs);
      console.log(this.dateDetail);
      this.today=this.dateDetail[0].checkin;
      this.tomorrow=this.dateDetail[0].checkout;
    }else{ //get todayand tommorow
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      this.today=this.formatDate(today);
      this.tomorrow=this.formatDate(tomorrow);
    }
    console.log(this.today , this.tomorrow);
  }

  //date format
  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

}
