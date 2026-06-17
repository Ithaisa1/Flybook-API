export interface Flight {
    id: number;
    airline: string;
    flightNumber: string;
    origin: string;
    destination: string;
    departureDate: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
    availableSeats: number;
}
