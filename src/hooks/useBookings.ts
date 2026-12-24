import { useState } from "react";
import { firstFreeDay } from "../lib/reservations";
import type { Car, DateRange } from "../types";

/** Выбранные даты и мои брони по всем машинам */
export function useBookings(cars: Car[]) {
  // id машины → сколько суток забронировано
  const [bookings, setBookings] = useState<Record<number, number>>({});
  // id машины → выбранный в календаре период
  const [ranges, setRanges] = useState<Record<number, DateRange>>({});

  const rangeOf = (car: Car): DateRange => {
    if (ranges[car.id]) return ranges[car.id];
    const first = firstFreeDay(car);
    return { start: first, end: first };
  };

  const changeRange = (id: number, start: number, end: number) => {
    setRanges((r) => ({ ...r, [id]: { start, end } }));
    // уже созданную бронь пересчитываем под новые даты
    setBookings((b) => (id in b ? { ...b, [id]: end - start + 1 } : b));
  };

  const book = (id: number, days: number) => setBookings((b) => ({ ...b, [id]: days }));

  const cancel = (id: number) =>
    setBookings((b) => {
      const { [id]: _removed, ...rest } = b;
      return rest;
    });

  const count = Object.keys(bookings).length;
  const total = cars.reduce((sum, c) => sum + c.pricePerDay * (bookings[c.id] ?? 0), 0);

  return { bookings, rangeOf, changeRange, book, cancel, count, total };
}

export type Rental = ReturnType<typeof useBookings>;
