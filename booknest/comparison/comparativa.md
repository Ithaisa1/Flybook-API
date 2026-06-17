# NestJS vs JavaScript (Express) - Comparativa

## 1. Estructura del proyecto

```
📦 NestJS (TypeScript)              📦 Express (JavaScript)
 ┣━ src/                             ┣━ express-server/
 ┃  ┣━ flights/                      ┃  ┣━ server.js
 ┃  ┃  ┣━ flights.module.ts          ┃  ┣━ routes/
 ┃  ┃  ┣━ flights.controller.ts      ┃  ┃  ┣━ flights.js
 ┃  ┃  ┣━ flights.service.ts         ┃  ┃  ┗━ bookings.js
 ┃  ┃  ┣━ dto/                       ┃  ├─ middleware/
 ┃  ┃  ┗━ interfaces/                ┃  ┃  ┗━ validate.js
 ┃  ┣━ bookings/                     ┃  ┗━ public/
 ┃  ┃  ┣━ bookings.module.ts         ┃
 ┃  ┃  ┣━ bookings.controller.ts     ┗━ comparison/
 ┃  ┃  ┣━ bookings.service.ts            ┗━ express-flights.js  ← versión plana
 ┃  ┃  ┣━ dto/
 ┃  ┃  ┗━ interfaces/
 ┃  ┣━ app.module.ts
 ┃  ┗━ main.ts
```

**Nota:** Express incluye dos versiones: la organizada (`express-server/`) y la plana en un solo archivo (`comparison/express-flights.js`) para mostrar ambas caras.

---

## 2. Controladores: Ruteo con decoradores vs definiciones manuales

### NestJS (TypeScript)
```typescript
@Controller('flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Get()
  findAll() {
    return this.flightsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.flightsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateFlightDto) {
    return this.flightsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFlightDto) {
    return this.flightsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.flightsService.remove(id);
  }
}
```

### Express (JavaScript)
```javascript
app.get('/flights', (req, res) => {
  res.json(flights);
});

app.get('/flights/:id', (req, res) => {
  const flight = flights.find(f => f.id === Number(req.params.id));
  if (!flight) return res.status(404).json({ message: '...' });
  res.json(flight);
});

app.post('/flights', (req, res) => {
  const flight = { id: nextId++, ...req.body };
  flights.push(flight);
  res.status(201).json(flight);
});

app.patch('/flights/:id', (req, res) => {
  const flight = flights.find(f => f.id === Number(req.params.id));
  if (!flight) return res.status(404).json({ message: '...' });
  Object.assign(flight, req.body);
  res.json(flight);
});

app.delete('/flights/:id', (req, res) => {
  const idx = flights.findIndex(f => f.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: '...' });
  flights.splice(idx, 1);
  res.status(204).send();
});
```

**Diferencias clave:**
| NestJS | Express |
|--------|---------|
| `@Get()`, `@Post()` **decoradores** indican el método HTTP | `app.get(...)`, `app.post(...)` **funciones** definen la ruta |
| `@Param('id', ParseIntPipe)` **inyecta** y **valida** el parámetro | `Number(req.params.id)` validación **manual** |
| `@Body()` **inyecta** el body tipado | `req.body` sin control de tipos |
| **No usas** `req`, `res` — NestJS maneja la respuesta | Tú gestionas manualmente `res.json()`, `res.status()` |

---

## 3. Servicios: Inyección de dependencias vs funciones sueltas

### NestJS (TypeScript)
```typescript
@Injectable()
export class BookingsService {
  constructor(private readonly flightsService: FlightsService) {}
  //                        ⬆️ DI: NestJS inyecta FlightsService automáticamente

  create(dto: CreateBookingDto): Booking {
    const flight = this.flightsService.decreaseSeats(dto.flightId, dto.seatCount);
    const totalPrice = flight.price * dto.seatCount;
    // ... crea y devuelve la reserva
  }
}
```

### Express (JavaScript)
```javascript
app.post('/bookings', (req, res) => {
  const flight = flights.find(f => f.id === Number(req.body.flightId));
  //         ⬆️ No hay DI — accedes al array global directamente
  if (!flight) return res.status(404).json({ message: '...' });
  if (flight.availableSeats < req.body.seatCount)
    return res.status(400).json({ message: 'Sin suficientes asientos' });
  flight.availableSeats -= req.body.seatCount;
  // ... crea y devuelve la reserva
});
```

**Diferencias clave:**
| NestJS | Express |
|--------|---------|
| `@Injectable()` + `constructor(private readonly x: XService)` — **Inyección de Dependencias** | Llamas a los arrays/funciones directamente |
| Separación clara: Controller → Service → Model | Todo tiende a mezclarse en el archivo |
| Cada clase tiene una **responsabilidad única** | Un solo archivo con toda la lógica |

---

## 4. DTOs: Tipado vs datos sin validar

### NestJS (TypeScript)
```typescript
// create-flight.dto.ts
export class CreateFlightDto {
  readonly airline: string;
  readonly flightNumber: string;
  readonly origin: string;
  readonly destination: string;
  readonly departureDate: string;
  readonly departureTime: string;
  readonly arrivalTime: string;
  readonly price: number;
  readonly availableSeats: number;
}
```

### Express (JavaScript)
```javascript
// No existe — se usa req.body directamente
const flight = { id: nextId++, ...req.body };
```

**Diferencias clave:**
| NestJS | Express |
|--------|---------|
| DTO define **exactamente** qué campos espera y de qué tipo | `req.body` puede contener **cualquier cosa** |
| TypeScript valida en **compilación** | Los errores aparecen en **ejecución** |
| `readonly` evita mutaciones accidentales | Sin protección |

---

## 5. Módulos: encapsulación vs todo global

### NestJS (TypeScript)
```typescript
@Module({
  controllers: [FlightsController],
  providers: [FlightsService],
  exports: [FlightsService],  // ← Solo lo exportado es accesible
})
export class FlightsModule {}
```

### Express (JavaScript)
```javascript
// Todo está en el mismo scope global
let flights = [];
let bookings = [];
// Nada está encapsulado
```

**Diferencias clave:**
| NestJS | Express |
|--------|---------|
| `@Module()` agrupa controladores + servicios relacionados | No hay organización forzada |
| `exports` controla qué es público | Todo es accesible desde cualquier parte |

---

## 6. Manejo de errores

### NestJS (TypeScript)
```typescript
// flights.service.ts
findOne(id: number): Flight {
  const flight = this.flights.find(f => f.id === id);
  if (!flight) throw new NotFoundException(`Flight #${id} not found`);
  //                      ⬆️ NestJS captura esto y devuelve 404 automáticamente
  return flight;
}
```

### Express (JavaScript)
```javascript
app.get('/flights/:id', (req, res) => {
  const flight = flights.find(f => f.id === Number(req.params.id));
  if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });
  //             ⬆️ Debes devolver manualmente el error
  res.json(flight);
});
```

**Diferencias clave:**
| NestJS | Express |
|--------|---------|
| Lanzas `NotFoundException` y NestJS responde con 404 automático | Debes escribir `res.status(404).json(...)` manualmente |
| El **framework** maneja la respuesta de error | Tú manejas **cada** respuesta de error |

---

## 7. Bootstrap y configuración

### NestJS (TypeScript)
```typescript
// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(3000);
}
bootstrap();
```

### Express (JavaScript)
```javascript
const express = require('express');
const app = express();
app.use(express.json());
app.listen(3001, () => console.log('...'));
```

---

## Resumen: ¿Cuándo usar cada uno?

| Situación | NestJS | Express |
|-----------|--------|---------|
| Proyecto pequeño / MVP | ❌ Mucha estructura | ✅ Rápido de empezar |
| App empresarial / gran escala | ✅ Arquitectura modular | ❌ Se vuelve ilegible |
| Equipo grande | ✅ Código predecible y estandarizado | ❌ Cada developer hace lo suyo |
| TypeScript | ✅ Nativo | ⚠️ Se puede agregar pero no es nativo |
| API REST compleja | ✅ Decoradores + DTOs + Pipes | ⚠️ Posible pero repetitivo |
| Curva de aprendizaje | ❌ Más conceptos (decoradores, DI, módulos) | ✅ Básico: req, res, next |
