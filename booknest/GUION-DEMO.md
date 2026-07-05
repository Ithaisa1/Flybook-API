# Guion de la demo en vivo — Paso a paso
## Sección 6 de la página interactiva

**Pantalla:** Página web → sección 6 (Demo en vivo)
**Toggle:** NestJS activo (azul)
**Duración total:** ~2 minutos

---

## Bloque 1 — NestJS: GET (30s)

### Paso 1 — Mostrar vuelos existentes

**Acción:** Sitúa el ratón sobre el botón `GET /flights` del panel NestJS

**Texto:**
> "Vamos a empezar con NestJS. Lo primero, veamos los datos que ya hay."

**[PAUSA 2s]**

**Acción:** Haz clic en `GET /flights`

**Acción:** Espera a que aparezca la respuesta JSON en el recuadro negro

**[PAUSA 3s — deja que se vea la respuesta]**

**Texto:**
> "Ahí están los 5 vuelos de ejemplo. Iberia, American Airlines, Air France..."

---

### Paso 2 — Mostrar reservas existentes

**Acción:** Sin pausa, haz clic en `GET /bookings`

**[PAUSA 2s — espera la respuesta]**

**Texto:**
> "Y 2 reservas de ejemplo. Perfecto, el servidor responde."

---

## Bloque 2 — NestJS: POST + GET (30s)

### Paso 3 — Crear un vuelo nuevo

**Acción:** Rellena el formulario de "Crear vuelo" con:
- Aerolínea: `Vueling`
- Número vuelo: `VY1234`
- Origen: `Barcelona`
- Destino: `París`
- Fecha: `2026-08-01`
- Salida: `10:00`
- Llegada: `12:00`
- Precio: `80`
- Asientos: `60`

**[PAUSA 3s — mientras escribes]**

**Texto:**
> "Vamos a crear un vuelo nuevo. Relleno los campos..."

**[PAUSA 1s — al terminar de rellenar]**

**Acción:** Haz clic en `POST /flights`

**[PAUSA 3s — espera que aparezca la respuesta con el ID nuevo]**

**Texto:**
> "Creado. Le ha asignado el ID 6 automáticamente."

---

### Paso 4 — Verificar que se creó

**Acción:** Haz clic en `GET /flights` otra vez

**[PAUSA 2s]**

**Texto:**
> "Ahora hay 6 vuelos. El nuevo está al final."

**[PAUSA 2s — señala con el ratón el vuelo nuevo en la respuesta]**

---

## Bloque 3 — NestJS: POST reserva + PATCH (30s)

### Paso 5 — Crear una reserva

**Acción:** Rellena el formulario de "Crear reserva" con:
- ID del vuelo: `6`
- Nombre: `Ana López`
- Email: `ana@email.com`
- Asientos: `2`

**[PAUSA 3s]**

**Acción:** Haz clic en `POST /bookings`

**[PAUSA 3s]**

**Texto:**
> "Reserva creada. 2 asientos para Ana en el vuelo VY1234."

---

### Paso 6 — Cambiar estado de la reserva

**Acción:** En el formulario "Actualizar reserva", escribe:
- ID: `3`
- Status: `cancelled`

**[PAUSA 2s]**

**Acción:** Haz clic en `PATCH /bookings/3`

**[PAUSA 3s]**

**Texto:**
> "Cambiamos el estado a cancelada. El servidor responde con la reserva actualizada."

---

## Bloque 4 — NestJS: DELETE + verificar (20s)

### Paso 7 — Eliminar la reserva

**Acción:** En el formulario "Eliminar reserva", escribe:
- ID: `3`

**[PAUSA 1s]**

**Acción:** Haz clic en `DELETE /bookings/3`

**[PAUSA 2s]**

**Texto:**
> "La eliminamos."

---

### Paso 8 — Verificar

**Acción:** Haz clic en `GET /bookings`

**[PAUSA 3s]**

**Texto:**
> "Ahora solo quedan 2 reservas. La que cancelamos ya no está."

---

## Bloque 5 — Cambio a Express (15s)

### Paso 9 — Toggle

**Acción:** Sube el ratón hasta el toggle superior (sticky)

**[PAUSA 1s]**

**Acción:** Haz clic en `Express` (se pone gris, NestJS se atenúa)

**[PAUSA 3s — deja que se vea el efecto: el panel NestJS se bloquea con el candado]**

**Texto:**
> "Ahora cambiamos a Express. Fijaos cómo el panel de NestJS se bloquea. Express está activo."

---

## Bloque 6 — Express: mismas operaciones (30s)

### Paso 10 — GET en Express

**Acción:** Haz clic en `GET /flights` del panel Express

**[PAUSA 3s]**

**Texto:**
> "Mismos vuelos. El ID 6 sigue ahí porque Express tiene su propia copia en memoria."

---

### Paso 11 — Crear vuelo en Express

**Acción:** Rellena el mismo formulario de "Crear vuelo" en Express:
- Aerolínea: `Vueling`
- Número vuelo: `VY1234`
- Origen: `Barcelona`
- Destino: `París`
- Fecha: `2026-08-01`
- Salida: `10:00`
- Llegada: `12:00`
- Precio: `80`
- Asientos: `60`

**[PAUSA 2s]**

**Acción:** Haz clic en `POST /flights`

**[PAUSA 3s]**

**Texto:**
> "Creamos el mismo vuelo en Express. El resultado es exactamente igual: ID nuevo, mismos datos."

---

### Paso 12 — Crear reserva en Express

**Acción:** Rellena "Crear reserva" en Express:
- ID del vuelo: `6`
- Nombre: `Ana López`
- Email: `ana@email.com`
- Asientos: `2`

**[PAUSA 2s]**

**Acción:** Haz clic en `POST /bookings`

**[PAUSA 3s]**

**Texto:**
> "Reserva creada también."

---

## Bloque 7 — Cierre de la demo (10s)

### Paso 13 — Conclusión

**Texto:**
> "Ambos servidores hacen exactamente lo mismo. La diferencia no está en lo que se ve en la pantalla, sino en cómo está escrito el código detrás: NestJS con decoradores, módulos e inyección de dependencias; Express con rutas manuales y arrays globales. La estructura de NestJS hace que el código sea más fácil de mantener cuando el proyecto crece."

**[PAUSA 2s]**

> "Y esta es la demo. Pasamos a las conclusiones."

---

## Resumen de acciones por paso

| # | Acción | Botón/Formulario | Pausa |
|---|--------|------------------|-------|
| 1 | Click | NestJS → GET /flights | 3s |
| 2 | Click | NestJS → GET /bookings | 2s |
| 3 | Rellenar + click | NestJS → Crear vuelo → POST | 4s |
| 4 | Click | NestJS → GET /flights | 2s |
| 5 | Rellenar + click | NestJS → Crear reserva → POST | 4s |
| 6 | Rellenar + click | NestJS → Actualizar reserva ID=3 → PATCH | 3s |
| 7 | Rellenar + click | NestJS → Eliminar reserva ID=3 → DELETE | 2s |
| 8 | Click | NestJS → GET /bookings | 3s |
| 9 | Click | Toggle → Express | 3s |
| 10 | Click | Express → GET /flights | 3s |
| 11 | Rellenar + click | Express → Crear vuelo → POST | 4s |
| 12 | Rellenar + click | Express → Crear reserva → POST | 3s |
| 13 | — | — | 2s |
