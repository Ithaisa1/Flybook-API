const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

// Arrancamos las rutas (simulando "modulos")
const flightsRouter = require('./routes/flights');
const createBookingsRouter = require('./routes/bookings');

// Pasamos la referencia del array de vuelos a bookings (simulando DI)
const bookingsRouter = createBookingsRouter(flightsRouter.flights);

app.use('/flights', flightsRouter);
app.use('/bookings', bookingsRouter);

app.listen(PORT, () => {
  console.log(`✈️  Booknest (Express) corriendo en http://localhost:${PORT}`);
  console.log(`   API: http://localhost:${PORT}/flights`);
  console.log(`   Frontend: http://localhost:${PORT}`);
});
