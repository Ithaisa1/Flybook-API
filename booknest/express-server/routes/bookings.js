const { Router } = require('express');
const { validateFields, parseParam } = require('../middleware/validate');

// Recibimos la referencia al array de vuelos desde server.js
// (simulación cutre de Inyección de Dependencias)
module.exports = function (flightsRef) {
  const router = Router();

  let bookings = [
    { id: 1, flightId: 1, flightCode: 'IB3042', origin: 'Madrid', destination: 'Buenos Aires', passengerName: 'María García', passengerEmail: 'maria@email.com', seatCount: 2, totalPrice: 1780, status: 'confirmed', bookingDate: '2026-06-15' },
    { id: 2, flightId: 3, flightCode: 'AF1248', origin: 'París', destination: 'Tokio', passengerName: 'John Smith', passengerEmail: 'john@email.com', seatCount: 1, totalPrice: 1150, status: 'confirmed', bookingDate: '2026-06-16' },
  ];
  let nextId = 3;

  // GET /bookings
  router.get('/', (req, res) => {
    res.json(bookings);
  });

  // GET /bookings/:id
  router.get('/:id', parseParam('id'), (req, res) => {
    const booking = bookings.find(b => b.id === req.params.id);
    if (!booking) return res.status(404).json({ statusCode: 404, message: `Reserva #${req.params.id} no encontrada` });
    res.json(booking);
  });

  // POST /bookings
  router.post('/',
    validateFields([
      { name: 'flightId', type: 'number' },
      { name: 'passengerName', type: 'string' },
      { name: 'passengerEmail', type: 'string' },
      { name: 'seatCount', type: 'number' },
    ]),
    (req, res) => {
      const flight = flightsRef.find(f => f.id === Number(req.body.flightId));
      if (!flight) return res.status(404).json({ statusCode: 404, message: 'Vuelo no encontrado' });
      if (flight.availableSeats < req.body.seatCount)
        return res.status(400).json({ statusCode: 400, message: 'No hay suficientes asientos disponibles' });

      flight.availableSeats -= req.body.seatCount;
      const totalPrice = flight.price * req.body.seatCount;

      const booking = {
        id: nextId++,
        flightId: flight.id,
        flightCode: flight.flightNumber,
        origin: flight.origin,
        destination: flight.destination,
        passengerName: req.body.passengerName,
        passengerEmail: req.body.passengerEmail,
        seatCount: req.body.seatCount,
        totalPrice,
        status: 'confirmed',
        bookingDate: new Date().toISOString().split('T')[0],
      };
      bookings.push(booking);
      res.status(201).json(booking);
    }
  );

  // PATCH /bookings/:id
  router.patch('/:id', parseParam('id'), (req, res) => {
    const booking = bookings.find(b => b.id === req.params.id);
    if (!booking) return res.status(404).json({ statusCode: 404, message: `Reserva #${req.params.id} no encontrada` });
    Object.assign(booking, req.body);
    res.json(booking);
  });

  // DELETE /bookings/:id
  router.delete('/:id', parseParam('id'), (req, res) => {
    const idx = bookings.findIndex(b => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ statusCode: 404, message: `Reserva #${req.params.id} no encontrada` });
    bookings.splice(idx, 1);
    res.status(204).send();
  });

  return router;
};
