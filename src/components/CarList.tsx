import type { Rental } from "../hooks/useBookings";
import type { Car } from "../types";
import CarCard from "./CarCard";

interface Props {
  cars: Car[];
  /** Общее состояние броней: одна машина в разных разделах показывает одно и то же */
  rental: Rental;
}

export default function CarList({ cars, rental }: Props) {
  return (
    <div className="grid">
      {cars.map((car) => (
        <CarCard
          key={car.id}
          car={car}
          range={rental.rangeOf(car)}
          bookedDays={rental.bookings[car.id]}
          onRangeChange={(start, end) => rental.changeRange(car.id, start, end)}
          onBook={(days) => rental.book(car.id, days)}
          onCancel={() => rental.cancel(car.id)}
        />
      ))}
    </div>
  );
}
