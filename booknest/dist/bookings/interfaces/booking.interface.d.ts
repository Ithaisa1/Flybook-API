export interface Booking {
    id: number;
    flightId: number;
    flightCode: string;
    origin: string;
    destination: string;
    passengerName: string;
    passengerEmail: string;
    seatCount: number;
    totalPrice: number;
    status: 'confirmed' | 'cancelled' | 'completed';
    bookingDate: string;
}
