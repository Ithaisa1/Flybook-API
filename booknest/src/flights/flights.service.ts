import { Injectable, NotFoundException } from '@nestjs/common';
import { Flight } from './interfaces/flight.interface';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';

@Injectable()
export class FlightsService {
  private flights: Flight[] = [
    {
      id: 1,
      airline: 'Iberia',
      flightNumber: 'IB3042',
      origin: 'Madrid',
      destination: 'Buenos Aires',
      departureDate: '2026-07-10',
      departureTime: '23:55',
      arrivalTime: '06:45',
      price: 890,
      availableSeats: 42,
    },
    {
      id: 2,
      airline: 'American Airlines',
      flightNumber: 'AA900',
      origin: 'Miami',
      destination: 'Londres',
      departureDate: '2026-07-12',
      departureTime: '20:00',
      arrivalTime: '09:30',
      price: 720,
      availableSeats: 15,
    },
    {
      id: 3,
      airline: 'Air France',
      flightNumber: 'AF1248',
      origin: 'París',
      destination: 'Tokio',
      departureDate: '2026-07-15',
      departureTime: '10:20',
      arrivalTime: '06:10',
      price: 1150,
      availableSeats: 28,
    },
    {
      id: 4,
      airline: 'LATAM',
      flightNumber: 'LA2450',
      origin: 'Santiago',
      destination: 'Madrid',
      departureDate: '2026-07-18',
      departureTime: '21:30',
      arrivalTime: '15:00',
      price: 950,
      availableSeats: 35,
    },
    {
      id: 5,
      airline: 'Ryanair',
      flightNumber: 'FR5678',
      origin: 'Barcelona',
      destination: 'Roma',
      departureDate: '2026-07-20',
      departureTime: '06:15',
      arrivalTime: '08:00',
      price: 49,
      availableSeats: 120,
    },
  ];
  private nextId = 6;

  findAll(): Flight[] {
    return this.flights;
  }

  findOne(id: number): Flight {
    const flight = this.flights.find((f) => f.id === id);
    if (!flight) throw new NotFoundException(`Flight #${id} not found`);
    return flight;
  }

  create(dto: CreateFlightDto): Flight {
    const flight: Flight = { id: this.nextId++, ...dto };
    this.flights.push(flight);
    return flight;
  }

  update(id: number, dto: UpdateFlightDto): Flight {
    const flight = this.findOne(id);
    Object.assign(flight, dto);
    return flight;
  }

  remove(id: number): void {
    this.findOne(id);
    this.flights = this.flights.filter((f) => f.id !== id);
  }

  decreaseSeats(id: number, count: number): Flight {
    const flight = this.findOne(id);
    if (flight.availableSeats < count) {
      throw new NotFoundException(
        `Not enough seats available on flight #${id}`,
      );
    }
    flight.availableSeats -= count;
    return flight;
  }
}
