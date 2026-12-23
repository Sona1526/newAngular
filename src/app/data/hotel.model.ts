export interface Hotel {
  site:string;
  id: string;
  hotelName: string;
  petsAllowed:boolean;
  propertyType: string;
  roomFacilities: string[];
  choices: string[];
  address: string;
  starRating: number;
  reviewRating: number;
  reviewCount: number;
  shortDescriptions: string[];
  currency: string;
  checkInTime: string;
  checkOutTime: string;
  contact: {
    phone: string;
    email: string;
  };
  location: {
    latitude: number;
    longitude: number;
  };
  hotelAmenities: string[];
  imageList:string[];
  roomTypes: {
    id:number;
    name: string;
    guests: number;
    roomPrice: number;
    offerPrice: number;

    beds: string;
    availability: number;
  }[];
}
