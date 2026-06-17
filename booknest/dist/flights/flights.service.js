"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightsService = void 0;
const common_1 = require("@nestjs/common");
let FlightsService = class FlightsService {
    flights = [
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
    nextId = 6;
    findAll() {
        return this.flights;
    }
    findOne(id) {
        const flight = this.flights.find((f) => f.id === id);
        if (!flight)
            throw new common_1.NotFoundException(`Flight #${id} not found`);
        return flight;
    }
    create(dto) {
        const flight = { id: this.nextId++, ...dto };
        this.flights.push(flight);
        return flight;
    }
    update(id, dto) {
        const flight = this.findOne(id);
        Object.assign(flight, dto);
        return flight;
    }
    remove(id) {
        this.findOne(id);
        this.flights = this.flights.filter((f) => f.id !== id);
    }
    decreaseSeats(id, count) {
        const flight = this.findOne(id);
        if (flight.availableSeats < count) {
            throw new common_1.NotFoundException(`Not enough seats available on flight #${id}`);
        }
        flight.availableSeats -= count;
        return flight;
    }
};
exports.FlightsService = FlightsService;
exports.FlightsService = FlightsService = __decorate([
    (0, common_1.Injectable)()
], FlightsService);
//# sourceMappingURL=flights.service.js.map