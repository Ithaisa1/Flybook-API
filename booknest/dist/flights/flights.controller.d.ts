import { FlightsService } from './flights.service';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';
export declare class FlightsController {
    private readonly flightsService;
    constructor(flightsService: FlightsService);
    findAll(): import("./interfaces/flight.interface").Flight[];
    findOne(id: number): import("./interfaces/flight.interface").Flight;
    create(dto: CreateFlightDto): import("./interfaces/flight.interface").Flight;
    update(id: number, dto: UpdateFlightDto): import("./interfaces/flight.interface").Flight;
    remove(id: number): void;
}
