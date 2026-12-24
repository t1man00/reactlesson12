import type { Car } from "../types";

/** На сколько дней вперёд (включая сегодня) можно выбрать даты */
export const HORIZON_DAYS = 28;

/** Машина в резерве в этот день? */
export const isReserved = (car: Car, day: number) =>
  car.reservations?.some((r) => day >= r.from && day <= r.to) ?? false;

/** Есть ли чужая бронь внутри периода [from, to] */
export const hasReservation = (car: Car, from: number, to: number) =>
  car.reservations?.some((r) => r.from <= to && r.to >= from) ?? false;

/** Первый свободный день — с него начинается выбор по умолчанию */
export const firstFreeDay = (car: Car) => {
  for (let day = 0; day < HORIZON_DAYS; day++) {
    if (!isReserved(car, day)) return day;
  }
  return 0;
};
