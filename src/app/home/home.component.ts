import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { MyprojectsComponent } from "../myprojects/myprojects.component";
import { HotelBookingFooterComponent } from "../hotel-booking-footer/hotel-booking-footer.component";
@Component({
  selector: 'app-home',
  imports: [CommonModule, HotelBookingFooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  skills =  [
      { name: 'HTML', image: 'html' },
      { name: 'CSS', image: 'css' },
      { name: 'Bootstrap', image: 'bootstrap' },
      { name: 'JavaScript', image: 'javascript' },
      { name: 'TypeScript', image: 'typescript' },
      { name: 'JQuery', image: 'jquery' },
      { name: 'JAVA', image: 'javaa' },
      { name: 'SQL', image: 'sql' },

      { name: 'MySQL', image: 'mysql' },
      
      { name: 'Angular', image: 'angular' },
      { name: 'ReactJs', image: 'react' },

      { name: 'Git', image: 'git' },
      { name: 'GitHub', image: 'github' }
       
  ];
  angularSkills = [
    { name: 'Components, Modules & Services', image: 'fas fa-cubes fa-2x', color: 'text-danger' },
    { name: 'Reactive Forms', image: 'fas fa-edit fa-2x', color: 'text-warning' },
    { name: 'Template Forms', image: 'fas fa-pencil-alt fa-2x', color: 'text-secondary' },
    { name: 'Data Binding', image: 'fas fa-code-branch fa-2x', color: 'text-success' },
    { name: 'Directives', image: 'fas fa-code fa-2x', color: 'text-primary' },
    { name: 'Routing', image: 'fas fa-route fa-2x', color: 'text-info' },
    { name: 'Dependency Injection', image: 'fas fa-plug fa-2x', color: 'text-dark' },
    { name: 'HTTP & REST API', image: 'fas fa-network-wired fa-2x', color: 'text-success' },
    { name: 'Pipes & Custom Pipes', image: 'fas fa-filter fa-2x', color: 'text-warning' }

  ];
  ngOnInit(): void {
    //console.log(sessionStorage.getItem('token'));
    this.updateGreeting();
  }
  greeting: string = '';
  updateGreeting(): void {
    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {
      this.greeting = 'Good Morning';
    }
    else if (currentHour >= 12 && currentHour < 17) {
      this.greeting = 'Good Afternoon';
    }
    else {
      this.greeting = 'Good Evening';
    }
  }

}
