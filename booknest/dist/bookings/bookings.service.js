"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const flights_service_1 = require("../flights/flights.service");
let BookingsService = class BookingsService {
    flightsService;
    bookings = [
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
    nextId = 3;
    constructor(flightsService) {
        this.flightsService = flightsService;
    }
    findAll() {
        return this.bookings;
    }
    findOne(id) {
        const booking = this.bookings.find((b) => b.id === id);
        if (!booking)
            throw new common_1.NotFoundException(`Booking #${id} not found`);
        return booking;
    }
    create(dto) {
        const flight = this.flightsService.decreaseSeats(dto.flightId, dto.seatCount);
        const totalPrice = flight.price * dto.seatCount;
        const booking = {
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
    update(id, dto) {
        const booking = this.findOne(id);
        Object.assign(booking, dto);
        return booking;
    }
    remove(id) {
        this.findOne(id);
        this.bookings = this.bookings.filter((b) => b.id !== id);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [flights_service_1.FlightsService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map