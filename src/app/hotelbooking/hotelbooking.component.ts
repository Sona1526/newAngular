import { Component, ViewChild, HostListener,ElementRef,OnInit,ChangeDetectionStrategy } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { datas } from '../data/hotel-data'; // for data
import { Hotel } from '../data/hotel.model';// for data
import { DataService } from '../services/data.service'; // service
import { Router } from '@angular/router'; //routing
// for date pick
import Litepicker from 'litepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HotelBookingNavbarComponent } from "../hotel-booking-navbar/hotel-booking-navbar.component";
import { HotelBookingFooterComponent } from '../hotel-booking-footer/hotel-booking-footer.component';
// import { AuthService } from '../_service/auth.service';
// import {ChangeDetectionStrategy} from '@angular/core';
// import {provideNativeDateAdapter} from '@angular/material/core';
import { provideHttpClient, withInterceptorsFromDi  } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../app.component';

bootstrapApplication(AppComponent, {
  providers: [ provideHttpClient(withInterceptorsFromDi())]
});

@Component({
  selector: 'app-hotelbooking',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule,

     HotelBookingNavbarComponent,HotelBookingFooterComponent],
            changeDetection:ChangeDetectionStrategy.OnPush,

  templateUrl: './hotelbooking.component.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './hotelbooking.component.scss'
})
export class HotelbookingComponent implements OnInit {

  hotelList: Hotel[] = datas; //data taken from model
  //constructor(private auth:AuthService, private dataService: DataService, private router: Router,private eRef: ElementRef) {} //constructor for dataservice ,router

  constructor(private dataService: DataService, private router: Router,private eRef: ElementRef) {} //constructor for dataservice ,router

  place='';
  checkin :string | null = null;
  checkout : string | null = null;
  dateRange : string | null = null;
  pets=false;
  adult = 2;
  children = 0;
  room = 1;
  minValues = {
    adult: 1,
    children: 0,
    room: 1
  };
  submitted = false;
  hotelListCount =0;
  hotelSiteSearch: Hotel |undefined;
  inputValues:any[]=[];
  increment(field: 'adult' | 'children' | 'room') {
    this[field]++;
  }
  decrement(field: 'adult' | 'children' | 'room') {
    if (this[field] > this.minValues[field]) {
      this[field]--;
    }
  }
  //destination input dropdown show
  dropdownPlaces = ["Chennai", "Bangalore", "Hyderabad", "Delhi", "Mumbai", "Goa", "Jammu","tiruchirappalli","Madurai","Kochi","Munnar","Kolkata","Amritsar","vijayawada","Agra"];
  places: string = '';
  showDropdown: boolean = false;

  filtPlaces = [...new Set(this.hotelList.map(hotel => hotel.site))];
  get filteredDropdownPlaces(): string[] {
    const query = this.place.toLowerCase();
    const filtered = this.filtPlaces.filter(city => city.toLowerCase().includes(query));
    if (query === '') {
      return this.dropdownPlaces.slice(0, 7);//initially dropdownplaces
    }
    return filtered.slice(0, 7);
  }

  selectPlace(city: string) {
    this.place = city;     // update input field
    this.places = city;    // store selected place
    this.showDropdown = false;
  }
  //destination input dropdown hide
  hideDropdownWithDelay() {
    setTimeout(() => {
      this.showDropdown = false;
    }, 200);
  }
  @ViewChild('containerRef') containerRef!: ElementRef;
  //if click outside the dropdown places hide
  @HostListener('document:click', ['$event'])
   onClickOutside(event: Event) {
    if (this.containerRef && !this.containerRef.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }
  showErrorPopover =false;
  // WHEN SEARCH CLICK
  sendMessage(inputform: NgForm) {
    this.submitted = true;
    // popover error showing 5sec
    if (!this.hotelSiteSearch) {
      this.showErrorPopover = true;
      setTimeout(() => {
        this.showErrorPopover = false;
      }, 5000); // hides popover after 5 seconds
    }

    // console.log(this.place,this.adult,this.children,this.room,this.pets,this.checkin,this.checkout);
    this.dataService.updateMessage(this.place); //message send to hotels
    this.hotelListCount = this.hotelList.length;
    this.hotelSiteSearch =this.hotelList.find(hotel => hotel.site.toLowerCase() ===this.place.toLowerCase());
    if(this.place && this.hotelSiteSearch!==undefined ){
      const formValuesWithDates = {
        ...inputform.value,
        checkin: this.checkin,
        checkout: this.checkout
      };
      this.inputValues.push(formValuesWithDates);
      localStorage.setItem('receivedMessage', this.place.toLowerCase());
      localStorage.setItem('searchedinputs', JSON.stringify(this.inputValues));
      this.router.navigate(['/hotels']); //  Redirect to hotels
    }
    // console.log("inputvalues",this.inputValues);
    // console.log(localStorage.getItem("searchedinputs"));
  }


  /*************DESIGNS***************/

  //Browse by property click
  getPropertyType(type:any){
    //console.log(type);
    localStorage.setItem('receivedMessage', type.toLowerCase());
    this.router.navigate(['/hotels']); //  Redirect to hotels
  }
  // Popular destination click
  getDestination(destination:any){
    localStorage.setItem('receivedMessage', destination.toLowerCase());
    this.router.navigate(['/hotels']);
  }
 //Browse By property name
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('scrollContainer1', { static: false }) scrollContainer1!: ElementRef;
  @ViewChild('scrollContainer2', { static: false }) scrollContainer2!: ElementRef;
  scrollLeft() {
    this.scrollContainer.nativeElement.scrollBy({ left: -200, behavior: 'smooth' });
  }
  scrollRight() {
    this.scrollContainer.nativeElement.scrollBy({ left: 200, behavior: 'smooth' });
  }
  scrollLeft1() {
    this.scrollContainer1.nativeElement.scrollBy({ left: -200, behavior: 'smooth' });
  }

  scrollRight1() {
    this.scrollContainer1.nativeElement.scrollBy({ left: 200, behavior: 'smooth' });
  }
  scrollLeft2() {
    this.scrollContainer2.nativeElement.scrollBy({ left: -200, behavior: 'smooth' });
  }
  scrollRight2() {
    this.scrollContainer2.nativeElement.scrollBy({ left: 200, behavior: 'smooth' });
  }

  /*************pick a Vibe******************/
  types:any=[
    { name: "Beach", image: "hotel-1.jpg", typePlace:["Hyderabad","chennai","Goa"] },
    { name: "Outdoor", image: "hotel-2.jpg", typePlace: ["Munnar", "Ooty", "Manali"] },
    { name: "Relax", image: "hotel-3.jpg", typePlace: [ "Goa","Shimla", "Manali"]},
    { name: "Romance", image: "hotel-4.jpg", typePlace: [ "Shimla", "Darjeeling", "Munnar"] },
    { name: "Food", image: "hotel-5.jpg", typePlace: ["Jaipur", "Delhi", "Kolkata"] },
  ];

  typePlaces:string[]=[];
  selectedTypeName:string ='';
  animationfade='';

  typeClick(typeName:string){
    this.selectedTypeName = typeName;
    const selectedType = this.types.find((type:{name:string}) => type.name === typeName);
    this.typePlaces =selectedType.typePlace;
    //console.log(this.typePlaces);
  }

  popDestination:any[]=[];
  propType:any[]=[];
  propertyTypeCount:any[]=[];
  propertyTypeArray:any={};


  //INITIAL VALUES ****************************
  ngOnInit(): void {
    localStorage.clear();
    //picka vibecontent
    if(this.types.length>0){
      this.selectedTypeName= this.types[0].name;
      this.typePlaces = this.types[0].typePlace;
    }
     //Popular destination taken from json data
     this.popDestination = [...new Set(this.hotelList.map(hotel => hotel.site))];
     //console.log(this.popDestination);

     this.propertyTypeCount = this.hotelList.reduce((acc: any, hotel) => {
      acc[hotel.propertyType] = (acc[hotel.propertyType] || 0) + 1;
      return acc;
    }, {});
    // Convert object to array for display
    this.propertyTypeArray = Object.entries(this.propertyTypeCount).map(([type, count]) => ({
      type,count
    }));

    //canAccess call from service
    // this.auth.canAccess();

    //session storage
    //console.log(sessionStorage.getItem('token'));
  }


  // CHECK-IN CHECK-OUT DATES
  ngAfterViewInit() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const showedMonthsFromToday = new Date(today);
    showedMonthsFromToday.setMonth(today.getMonth() + 4); //upto 4 months will show in datepicker
    showedMonthsFromToday.setDate(0);

    this.checkin = this.formatDate(today);
    this.checkout = this.formatDate(tomorrow);
    this.dateRange = `${this.checkin} - ${this.checkout}`;

    const dateRangeInput = document.getElementById('date-range') as HTMLInputElement;
    if (dateRangeInput ) {
      dateRangeInput.value = `${this.checkin} - ${this.checkout}`;
    }

    new Litepicker({
      element: dateRangeInput,
      singleMode: false,
      format: 'DD-MM-YYYY',
      startDate: today,
      endDate: tomorrow,
      minDate: today, // past dates hidden
      maxDate: showedMonthsFromToday, //upto 6 months
      setup: (picker) => {
        picker.on('selected', (start, end) => {
          this.checkin = start.format('DD-MM-YYYY');
          this.checkout = end.format('DD-MM-YYYY');
          if (dateRangeInput) {
            dateRangeInput.value = `${this.checkin} - ${this.checkout}`;
          }
        });
      }
    });
  }
  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }


  // footer
  currentYear: number = new Date().getFullYear();
}
