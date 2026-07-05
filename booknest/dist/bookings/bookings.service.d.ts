import { Booking } from './interfaces/booking.interface';
import { CreateBookingDto } from './dto/create-booking.dto';
import { FlightsService } from '../flights/flights.service';
export declare class BookingsService {
    private readonly flightsService;
    private bookings;
    private nextId;
    constructor(flightsService: FlightsService);
    findAll(): Booking[];
    findOne(id: number): Booking;
    create(dto: CreateBookingDto): Booking;
    remove(id: number): void;
}
