import { Component , Inject, OnInit, PLATFORM_ID} from '@angular/core'; //local storage Inject,Platform id
import { DataService } from '../services/data.service'; //dataservice
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule,isPlatformBrowser  } from '@angular/common'; //local storage isPlatformBrowser
import { datas } from '../data/hotel-data'; //whole hotel data stored here
import { Hotel } from '../data/hotel.model';
import { Router,RouterModule  } from '@angular/router';
import { HotelBookingFooterComponent } from "../hotel-booking-footer/hotel-booking-footer.component";
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component";
import { filtersData, sectionListData } from '../data/filter-data';
import { Filters ,sectionList} from '../data/filter-data.model';
import { json } from 'node:stream/consumers';
import { HotelSortService } from '../services/hotel-sort.service';

@Component({
  selector: 'app-hotels',
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, HotelBookingFooterComponent, HotelBookingNavbarComponent],
  templateUrl: './hotels.component.html',
  styleUrl: './hotels.component.scss'
})
export class HotelsComponent implements OnInit{

  //range input filter
  minBudget = 300; //minimum budget
  maxBudget = 7000;//mximum budget
  Filters: any;
  res=0;

  //price ,chekbox sort start
    validateRange() {
      if (this.minBudget > this.maxBudget) {
        this.minBudget = this.maxBudget;
      }
      this.searchResult = this.filterHotels();
    }
    onCheckboxChange(value: string, event: Event): void {
      const isChecked = (event.target as HTMLInputElement).checked;

      if (isChecked) {
        if (!this.checkBoxValues.includes(value)) {
          this.checkBoxValues.push(value);
        }
      } else {
        this.checkBoxValues = this.checkBoxValues.filter(v => v !== value);
      }

      this.searchResult = this.filterHotels();
    }
    filterHotels(): Hotel[] {
      const normalizedMessage = this.receivedMessage.toLowerCase();

      const allPropertyTypes = [...new Set(this.hotelList.map(h => h.propertyType))];
      const selectedPropertyTypes = this.checkBoxValues.filter(val => allPropertyTypes.includes(val));
      const otherFilters = this.checkBoxValues.filter(val => !selectedPropertyTypes.includes(val));

      const inputExists = this.getinputValues.length > 0;
      let guestCount = 0;
      let petsRequired = false;

      if (inputExists) {
        const input = this.getinputValues[0];
        guestCount = input.adult;
        petsRequired = input.pets;
        this.pets = input.pets;
        this.searchedinput1 = input.adult;
      }

      return this.hotelList.map(hotel => {
        const isSiteMatch = hotel.site.toLowerCase() === normalizedMessage ||
                            hotel.propertyType.toLowerCase() === normalizedMessage;

        const filteredRooms = hotel.roomTypes.filter(room => {
          const discountPrice = Math.round(room.roomPrice * (1 - room.offerPrice / 100));
          return discountPrice >= this.minBudget && discountPrice <= this.maxBudget;
        });

        const hasMatchingPropertyType =
          selectedPropertyTypes.length === 0 || selectedPropertyTypes.includes(hotel.propertyType);

        const matchesOtherFilters = otherFilters.every(val =>
          hotel.hotelAmenities.includes(val) ||
          hotel.roomFacilities.includes(val) ||
          hotel.choices.includes(val) ||
          (val === 'Pets allowed' && hotel.petsAllowed)
        );

        const matchesGuestCount = inputExists
          ? hotel.roomTypes.some(room => room.guests === guestCount)
          : true;

        const allowsPets = petsRequired ? hotel.petsAllowed === true : true;

        const passes = filteredRooms.length > 0 &&
                      isSiteMatch &&
                      (!this.checkBoxValues.length || (hasMatchingPropertyType && matchesOtherFilters)) &&
                      matchesGuestCount &&
                      allowsPets;

        if (passes) {
          return { ...hotel, roomTypes: filteredRooms };
        }
        return null;
      }).filter((hotel): hotel is Hotel => hotel !== null);
    }
  //price ,chekbox sort end


  // for GST
  getGstRate(tariff: number): number {
    if (tariff <= 1000) return 0;
    if (tariff <= 7500) return 12;
    return 18;
  }

  calculateGstAmount(tariff: number): number {
    const rate = this.getGstRate(tariff);
    return (tariff * rate) / 100;
  }

  // checkbox input
  checkBoxValues: string[] = [];
  checkBoxValuesList:Filters[]=[];
  pets=false;
  isChecked(value: string): boolean {
    return this.checkBoxValues.includes(value);
  }


  //filterdata model filter value get in string
  sanitizeFilterValues(sectionKey: string, filter: any): string[] {
    const values = filter[sectionKey];
    if (Array.isArray(values)) {
      return values.map(v => v.toString());
    }
    return [];
  }


  //hotel listing content
  hotelList: Hotel[] = datas;
  filterList: Filters[]=filtersData;
  sectionFilter:sectionList[]=sectionListData;
  //filterListData:Filters[]=[];
  searchResult: Hotel[] = [];
  searchResult1:Hotel[] = [];
  // initial
  hotelListCount: number = 0;
  receivedMessage: string = '';
  searchedinput1:any=[];
  getinputValues:any=[];
  petsAllowed=false;
  isBrowser: boolean;

  // star
  getStars(count: number): any[] {
    const validRating = Math.floor(Number(count));
    return Array(validRating);
  }

  constructor(private dataService: DataService, @Inject(PLATFORM_ID) private platformId: Object,private router: Router) {
    this.isBrowser = isPlatformBrowser(this.platformId); // localstorage
  }
  noResultMessage: string = '';
  ngOnInit() {


    // STEP 1: Try getting from localStorage
    if(this.isBrowser){
      const savedMessage = localStorage.getItem('receivedMessage');
      const searchedinputs =localStorage.getItem('searchedinputs');

      if (savedMessage && !searchedinputs) {
        this.receivedMessage = savedMessage;
        this.searchResult = this.hotelList.filter(hotel =>
          ( hotel.site.toLowerCase() === this.receivedMessage  && hotel.roomTypes.some(room => room.availability>0)  ||
            hotel.propertyType.toLowerCase() === this.receivedMessage && hotel.roomTypes.some(room => room.availability>0)
          )
        );
      }

      if (savedMessage && searchedinputs) {
        this.receivedMessage = savedMessage;
        this.getinputValues = JSON.parse(searchedinputs); // inputValues is now an array
        if (this.getinputValues.length > 0) {
          const data = this.getinputValues[0]; // Get the first object
          const adult = data.adult;
          const pets =data.pets;
          this.searchedinput1 = adult;
          this.searchResult = this.hotelList.filter(hotel => {
          const matchesSite = hotel.site.toLowerCase() === this.receivedMessage.toLowerCase();
          const matchesPropertyType = hotel.propertyType.toLowerCase() === this.receivedMessage.toLowerCase();
          const hasAvailableRoom = hotel.roomTypes.some(room => room.availability > 0 );
          const matchesGuestCount = hotel.roomTypes.some(room =>room.guests === this.searchedinput1);
          if(pets===false){this.petsAllowed = hotel.petsAllowed === true || hotel.petsAllowed === false;}
          if(pets===true){this.petsAllowed = hotel.petsAllowed === true; }
          //console.log(petsAllowed);
          return (
            (matchesSite && hasAvailableRoom && matchesGuestCount && this.petsAllowed)
            ||
            (matchesPropertyType && hasAvailableRoom)
          );
          });
        }
      }
    }
    // design
    this.noResultMessage = 'No Properties Found in '+ this.receivedMessage +'...';

  }

  //hotelDetails() page
  hotelDetails(){
    this.router.navigate(['/hoteldetails']);
  }
  //mobile design filter toggle
  isMobileFilterVisible: boolean = false;
  toggleMobileFilter() {
    this.isMobileFilterVisible = !this.isMobileFilterVisible;
  }

}
