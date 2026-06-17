import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking } from './interfaces/booking.interface';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { FlightsService } from '../flights/flights.service';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [
    {
      id: 1,
      flightId: 1,
      flightCode: 'IB3042',
      origin: 'Madrid',
      destination: 'Buenos Aires',
      passengerName: 'María García',
      passengerEmail: 'maria@email.com',
      seatCount: 2,
      totalPrice: 1780,
      status: 'confirmed',
      bookingDate: '2026-06-15',
    },
    {
      id: 2,
      flightId: 3,
      flightCode: 'AF1248',
      origin: 'París',
      destination: 'Tokio',
      passengerName: 'John Smith',
      passengerEmail: 'john@email.com',
      seatCount: 1,
      totalPrice: 1150,
      status: 'confirmed',
      bookingDate: '2026-06-16',
    },
  ];
  private nextId = 3;

  constructor(private readonly flightsService: FlightsService) {}

  findAll(): Booking[] {
    return this.bookings;
  }

  findOne(id: number): Booking {
    const booking = this.bookings.find((b) => b.id === id);
    if (!booking) throw new NotFoundException(`Booking #${id} not found`);
    return booking;
  }

  create(dto: CreateBookingDto): Booking {
    const flight = this.flightsService.decreaseSeats(
      dto.flightId,
      dto.seatCount,
    );
    const totalPrice = flight.price * dto.seatCount;
    const booking: Booking = {
      id: this.nextId++,
      flightId: dto.flightId,
      flightCode: flight.flightNumber,
      origin: flight.origin,
      destination: flight.destination,
      passengerName: dto.passengerName,
      passengerEmail: dto.passengerEmail,
      seatCount: dto.seatCount,
      totalPrice,
      status: 'confirmed',
      bookingDate: new Date().toISOString().split('T')[0],
    };
    this.bookings.push(booking);
    return booking;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, dto);
    return booking;
  }

  remove(id: number): void {
    this.findOne(id);
    this.bookings = this.bookings.filter((b) => b.id !== id);
  }
}
