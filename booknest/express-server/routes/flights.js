const { Router } = require('express');
const { validateFields, parseParam } = require('../middleware/validate');

const router = Router();

let flights = [
  { id: 1, airline: 'Iberia', flightNumber: 'IB3042', origin: 'Madrid', destination: 'Buenos Aires', departureDate: '2026-07-10', departureTime: '23:55', arrivalTime: '06:45', price: 890, availableSeats: 42 },
  { id: 2, airline: 'American Airlines', flightNumber: 'AA900', origin: 'Miami', destination: 'Londres', departureDate: '2026-07-12', departureTime: '20:00', arrivalTime: '09:30', price: 720, availableSeats: 15 },
  { id: 3, airline: 'Air France', flightNumber: 'AF1248', origin: 'París', destination: 'Tokio', departureDate: '2026-07-15', departureTime: '10:20', arrivalTime: '06:10', price: 1150, availableSeats: 28 },
  { id: 4, airline: 'LATAM', flightNumber: 'LA2450', origin: 'Santiago', destination: 'Madrid', departureDate: '2026-07-18', departureTime: '21:30', arrivalTime: '15:00', price: 950, availableSeats: 35 },
  { id: 5, airline: 'Ryanair', flightNumber: 'FR5678', origin: 'Barcelona', destination: 'Roma', departureDate: '2026-07-20', departureTime: '06:15', arrivalTime: '08:00', price: 49, availableSeats: 120 },
];
let nextId = 6;

// GET /flights
router.get('/', (req, res) => {
  res.json(flights);
});

// GET /flights/:id
router.get('/:id', parseParam('id'), (req, res) => {
  const flight = flights.find(f => f.id === req.params.id);
  if (!flight) return res.status(404).json({ statusCode: 404, message: `Vuelo #${req.params.id} no encontrado` });
  res.json(flight);
});

// POST /flights
router.post('/',
  validateFields([
    { name: 'airline', type: 'string' },
    { name: 'flightNumber', type: 'string' },
    { name: 'origin', type: 'string' },
    { name: 'destination', type: 'string' },
    { name: 'departureDate', type: 'string' },
    { name: 'departureTime', type: 'string' },
    { name: 'arrivalTime', type: 'string' },
    { name: 'price', type: 'number' },
    { name: 'availableSeats', type: 'number' },
  ]),
  (req, res) => {
    const flight = { id: nextId++, ...req.body };
    flights.push(flight);
    res.status(201).json(flight);
  }
);

// PATCH /flights/:id
router.patch('/:id', parseParam('id'), (req, res) => {
  const flight = flights.find(f => f.id === req.params.id);
  if (!flight) return res.status(404).json({ statusCode: 404, message: `Vuelo #${req.params.id} no encontrado` });
  Object.assign(flight, req.body);
  res.json(flight);
});

// DELETE /flights/:id
router.delete('/:id', parseParam('id'), (req, res) => {
  const idx = flights.findIndex(f => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ statusCode: 404, message: `Vuelo #${req.params.id} no encontrado` });
  flights.splice(idx, 1);
  res.status(204).send();
});

// Exportamos el array para que bookings.js pueda acceder (simulando DI)
router.flights = flights;

module.exports = router;
