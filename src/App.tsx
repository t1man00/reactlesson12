import { useState } from "react";
import { cars, formatPrice } from "./data/cars";
import CarCard from "./components/CarCard";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  // id машины → сколько суток забронировано
  const [bookings, setBookings] = useState<Record<number, number>>({});

  const book = (id: number, days: number) => setBookings((b) => ({ ...b, [id]: days }));

  const cancel = (id: number) =>
    setBookings((b) => {
      const { [id]: _removed, ...rest } = b;
      return rest;
    });

  const count = Object.keys(bookings).length;
  const total = cars.reduce((sum, c) => sum + c.pricePerDay * (bookings[c.id] ?? 0), 0);

  return (
    <>
      <header className="header">
        <span className="logo">Авто&nbsp;на&nbsp;сутки</span>
        <div className="header-actions">
          <div className="cart" aria-live="polite">
            <span aria-hidden="true">🚗</span>
            <b>{count}</b>
            {count > 0 && <span className="cart-total">{formatPrice(total)}</span>}
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Аренда авто на сутки</h1>
          <p>Пять машин на любой случай: от экономичного хэтчбека до минивэна на девять мест. Цены в тенге за сутки.</p>
        </section>

        <section className="grid" aria-label="Каталог автомобилей">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              bookedDays={bookings[car.id]}
              onBook={(days) => book(car.id, days)}
              onCancel={() => cancel(car.id)}
            />
          ))}
        </section>
      </main>

      <footer className="footer">© Авто на сутки · демо-данные</footer>
    </>
  );
}
