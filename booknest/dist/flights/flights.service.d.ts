import { Flight } from './interfaces/flight.interface';
import { CreateFlightDto } from './dto/create-flight.dto';
export declare class FlightsService {
    private flights;
    private nextId;
    findAll(): Flight[];
    findOne(id: number): Flight;
    create(dto: CreateFlightDto): Flight;
    remove(id: number): void;
    decreaseSeats(id: number, count: number): Flight;
}
