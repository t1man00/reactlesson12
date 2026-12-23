import { useState } from "react";
import { type Car, formatDays, formatPrice } from "../data/cars";
import CarIllustration from "../CarIllustration";
import BookButton from "./BookButton";
import DaysStepper from "./DaysStepper";

interface Props {
  car: Car;
  /** Сколько суток забронировано; undefined — машина не забронирована */
  bookedDays?: number;
  onBook: (days: number) => void;
  onCancel: () => void;
}

export default function CarCard({ car, bookedDays, onBook, onCancel }: Props) {
  const [days, setDays] = useState(bookedDays ?? 1);
  const booked = bookedDays !== undefined;

  const changeDays = (next: number) => {
    setDays(next);
    if (booked) onBook(next); // пересчитываем уже созданную бронь
  };

  return (
    <article className={booked ? "card is-booked" : "card"}>
      <div className="card-image">
        {car.badge && <span className="badge">{car.badge}</span>}
        <CarIllustration kind={car.kind} color={car.color} />
      </div>
      <div className="card-body">
        <h2>{car.name}</h2>
        <p className="desc">{car.description}</p>
        <dl className="specs">
          <div>
            <dt>Год</dt>
            <dd>{car.year}</dd>
          </div>
          <div>
            <dt>Коробка</dt>
            <dd>{car.transmission}</dd>
          </div>
          <div>
            <dt>Мест</dt>
            <dd>{car.seats}</dd>
          </div>
          <div>
            <dt>Топливо</dt>
            <dd>{car.fuel}</dd>
          </div>
        </dl>
        <div className="buy">
          <div className="price">
            <b>
              {formatPrice(car.pricePerDay)} <span className="unit">/ сутки</span>
            </b>
            {car.oldPricePerDay && <s>{formatPrice(car.oldPricePerDay)}</s>}
          </div>
          <div className="rent-total">
            Итого за {formatDays(days)}: <b>{formatPrice(car.pricePerDay * days)}</b>
          </div>
          <div className="rent-actions">
            <DaysStepper value={days} onChange={changeDays} />
            <BookButton booked={booked} onBook={() => onBook(days)} onCancel={onCancel} />
          </div>
        </div>
      </div>
    </article>
  );
}
