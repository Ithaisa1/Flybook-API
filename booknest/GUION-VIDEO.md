# Guion de video — NestJS vs Express: estructura vs libertad
## Proyecto Booknest · Sistema de reservas de vuelos

**Duración:** 5-6 min · **Formato:** Pantalla (VS Code + navegador) + voz

---

## 0. Intro (20s)

**Pantalla:** Página web (localhost:3000) — toggle marcando NestJS

> "Hola, soy [nombre]. Hoy os explico las diferencias entre **NestJS** y **Express**. He creado Booknest, un sistema de reservas de vuelos, con ambos frameworks para mostraros sobre código real las diferencias de estructura."

---

## 1. Árbol de directorios (40s)

**Pantalla:** VS Code — src/ de NestJS

> "Primero, la estructura. NestJS divide el código en **módulos**: cada funcionalidad tiene su carpeta con controlador, servicio y DTOs. El framework te obliga a organizarte."

**[Abrir express-server/]**

> "En Express he creado yo la estructura a mano. Y si no lo haces, acabas con esto:"

**[Abrir comparison/express-flights.js]**

> "89 líneas con rutas, validación y lógica todo mezclado. Para un proyecto pequeño sirve, pero al crecer se complica."

---

## 2. Controladores: decoradores vs manual (1 min)

**Pantalla:** VS Code — split vertical:
- Izquierda: `src/flights/flights.controller.ts`
- Derecha: `express-server/routes/flights.js`

[Señalar con el ratón mientras se habla]

> "Aquí se ve la diferencia clave. Mismo endpoint, dos enfoques."
>
> **NestJS:** `@Get(':id')` + `@Param('id', ParseIntPipe)` → defines ruta, extraes parámetro y validas en una línea. El método ni toca `req` ni `res`. Solo devuelve datos.
>
> **Express:** `router.get('/:id', (req, res) => {...})`. Tienes que parsear `req.params.id` con `Number()`, comprobar si existe, escribir `res.status(404).json(...)` a mano."

---

## 3. Inyección de dependencias (40s)

**Pantalla:** VS Code — `src/bookings/bookings.service.ts`

[Señalar línea 39: `constructor(private readonly flightsService: FlightsService)`]

> "Aquí `BookingsService` necesita `FlightsService` para reservar asientos. En NestJS lo declaras en el constructor y el framework lo inyecta solo. Nunca haces `new FlightsService()`."
>
> "Ventaja para tests: si quiero probar este método, paso un simulacro desde el test — `new BookingsService(mock)` — y el servicio ni se entera. No hay que modificar nada."

**[Abrir `express-server/routes/bookings.js`, señalando línea 6: `function (flightsRef)`]**

> "En Express pasamos el array de vuelos como parámetro manualmente. Funciona, pero es más frágil."

---

## 4. DTOs y tipado (30s)

**Pantalla:** VS Code — `src/flights/dto/create-flight.dto.ts`

> "Los DTOs definen exactamente qué campos esperas. Si alguien envía un `price` como texto, TypeScript ni compila."
>
> "En Express no hay DTOs. El `req.body` puede traer cualquier cosa y te enteras en ejecución."

---

## 5. Manejo de errores (20s)

**Pantalla:** Página web — sección 5

> "En NestJS: `throw new NotFoundException()` y el framework responde con 404 automático. En Express escribes `res.status(404).json()` en cada ruta. Es código repetitivo que NestJS te ahorra."

---

## 6. Demo en vivo (1 min 30s)

**Pantalla:** Página web — sección 6 (demo), modo NestJS

> "Y ahora la práctica. Dos paneles: NestJS a la izquierda, Express a la derecha. Veamos."

**[GET /flights en NestJS]**

> "Pido los vuelos."

**[Crear vuelo: Vueling, VY1234, Barcelona-París, 80€, 60 asientos]**

> "Creo un vuelo. POST. Creado con ID nuevo."

**[GET bookings] → [Crear reserva en NestJS]**

> "Creo una reserva para ese vuelo."

**[Pulsar Express en el toggle superior — el panel NestJS se bloquea]**

> "Cambio a Express. El panel de NestJS se bloquea con un candado."

**[GET /flights + crear booking en Express]**

> "Mismas operaciones, mismos resultados. **La diferencia no está en lo que hacen, sino en cómo está escrito el código detrás.**"

---

## 7. Cierre — ¿Cuál elegir? (20s)

**Pantalla:** Página web — tabla de diferencias (sección 1)

> **Express:** proyectos pequeños, prototipos, máxima libertad.
>
> **NestJS:** proyectos que van a crecer, equipos grandes, código que necesita mantenerse en el tiempo.
>
> No es mejor o peor. Es **estructura vs libertad**. Depende de lo que necesites. Gracias."

---

## Tiempos totales

| Sección | Tiempo |
|---------|--------|
| Intro | 0:20 |
| Árbol directorios | 0:40 |
| Controladores (split) | 1:00 |
| Inyección Dependencias | 0:40 |
| DTOs | 0:30 |
| Errores | 0:20 |
| Demo | 1:30 |
| Cierre | 0:20 |
| **Total** | **~5:20 min** |

---

## Notas técnicas para grabar

| Momento | Qué hacer en pantalla |
|---------|-----------------------|
| Árbol NestJS | `explorador VS Code` → abrir `src/flights/` |
| Árbol Express | Abrir `express-server/routes/` y `comparison/express-flights.js` |
| Split controladores | VS Code: click derecho sobre pestaña → "Dividir a la derecha" |
| DI | Señalar `constructor(private readonly flightsService: FlightsService)` |
| Demo | Tener ambos servidores corriendo con `npm run dev:all` |
| Cambio toggle | Hacerlo lento para que se vea el efecto candado |
