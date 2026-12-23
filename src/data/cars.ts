export type CarKind = "compact" | "sedan" | "suv" | "van" | "electric";

export interface Car {
  id: number;
  name: string;
  kind: CarKind;
  color: string;
  description: string;
  year: number;
  transmission: string;
  seats: number;
  fuel: string;
  /** Цена за сутки, ₸ */
  pricePerDay: number;
  oldPricePerDay?: number;
  badge?: string;
  /**
   * Периоды, когда машина в резерве (бронь других клиентов).
   * Дни считаются от сегодня: 0 — сегодня, 3 — четвёртый день. Границы включительно.
   */
  reservations?: Reservation[];
}

export interface Reservation {
  from: number;
  to: number;
}

export const cars: Car[] = [
  {
    id: 1,
    name: "Kia Rio",
    kind: "compact",
    color: "#c8402f",
    description: "Экономичный городской хэтчбек: удобно парковаться и мало тратить на бензин.",
    year: 2022,
    transmission: "Автомат",
    seats: 5,
    fuel: "Бензин",
    pricePerDay: 12900,
    badge: "Эконом",
  },
  {
    id: 2,
    name: "Toyota Camry",
    kind: "sedan",
    color: "#2f4a6b",
    description: "Комфортный седан бизнес-класса для поездок по городу и между городами.",
    year: 2023,
    transmission: "Автомат",
    seats: 5,
    fuel: "Бензин",
    pricePerDay: 24900,
    badge: "Хит",
    reservations: [{ from: 3, to: 3 }], // занята только 4-й день
  },
  {
    id: 3,
    name: "Toyota Land Cruiser Prado",
    kind: "suv",
    color: "#4f6f52",
    description: "Полноприводный внедорожник для гор, трассы и бездорожья. Багажник на 7 человек.",
    year: 2022,
    transmission: "Автомат",
    seats: 7,
    fuel: "Дизель",
    pricePerDay: 54900,
    reservations: [{ from: 2, to: 4 }],
  },
  {
    id: 4,
    name: "Hyundai Staria",
    kind: "van",
    color: "#c9b38a",
    description: "Просторный минивэн для большой семьи или группы друзей, до 9 пассажиров.",
    year: 2023,
    transmission: "Автомат",
    seats: 9,
    fuel: "Дизель",
    pricePerDay: 44900,
    oldPricePerDay: 49900,
    badge: "−10%",
    reservations: [{ from: 7, to: 9 }],
  },
  {
    id: 5,
    name: "Tesla Model 3",
    kind: "electric",
    color: "#7f8fa3",
    description: "Электромобиль с запасом хода до 500 км и тихим, плавным ходом.",
    year: 2023,
    transmission: "Автомат",
    seats: 5,
    fuel: "Электро",
    pricePerDay: 39900,
    badge: "Новинка",
    reservations: [{ from: 10, to: 12 }],
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-KZ").format(value) + " ₸";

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

/** Склонение: 1 сутки, 2 суток, 5 суток */
export const formatDays = (n: number) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} сутки`;
  return `${n} суток`;
};
