import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    findAll(): import("./interfaces/booking.interface").Booking[];
    findOne(id: number): import("./interfaces/booking.interface").Booking;
    create(dto: CreateBookingDto): import("./interfaces/booking.interface").Booking;
    remove(id: number): void;
}
