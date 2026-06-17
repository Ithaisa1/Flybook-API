export class UpdateBookingDto {
  readonly status?: 'confirmed' | 'cancelled' | 'completed';
  readonly seatCount?: number;
}
