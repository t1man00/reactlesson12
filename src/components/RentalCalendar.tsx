import { useState } from "react";
import type { Car } from "../types";
import { HORIZON_DAYS, hasReservation, isReserved } from "../lib/reservations";
import { dateAt, formatFull, formatMonthShort, formatMonths, leadingBlanks } from "../lib/dates";

interface Props {
  car: Car;
  /** Выбранный период в днях от сегодня, границы включительно */
  start: number;
  end: number;
  onChange: (start: number, end: number) => void;
}

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

/**
 * Календарь выбора периода аренды: первый клик — начало, второй — конец.
 * Дни, когда машина в резерве, закрыты, и период нельзя растянуть через них.
 */
export default function RentalCalendar({ car, start, end, onChange }: Props) {
  const [pickingEnd, setPickingEnd] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const lead = leadingBlanks();
  const rows = Math.ceil((lead + HORIZON_DAYS) / 7);
  const cells = Array.from({ length: rows * 7 }, (_, i) => i - lead);

  const pick = (day: number) => {
    if (pickingEnd && day >= start && !hasReservation(car, start, day)) {
      onChange(start, day);
      setPickingEnd(false);
      setBlocked(false);
      return;
    }
    // Нажали дальше чужой брони (или раньше начала) — начинаем выбор заново с этого дня
    setBlocked(pickingEnd && day > start);
    onChange(day, day);
    setPickingEnd(true);
  };

  return (
    <div className="calendar-wrap">
      <div className="cal-caption">{formatMonths(0, HORIZON_DAYS - 1)}</div>
      <div className="calendar">
        {WEEKDAYS.map((w) => (
          <span className="cal-weekday" key={w}>
            {w}
          </span>
        ))}
        {cells.map((day) => {
          if (day < 0) return <span key={day} />;

          const date = dateAt(day);
          const reserved = isReserved(car, day);
          const outside = day >= HORIZON_DAYS;
          const classes = ["cal-day"];
          if (day >= start && day <= end) classes.push("in-range");
          if (day === start) classes.push("is-start");
          if (day === end) classes.push("is-end");
          if (day === 0) classes.push("is-today");
          if (reserved) classes.push("is-reserved");
          if (outside) classes.push("is-outside");

          return (
            <button
              key={day}
              type="button"
              className={classes.join(" ")}
              disabled={reserved || outside}
              onClick={() => pick(day)}
              aria-pressed={day >= start && day <= end}
              aria-label={`${formatFull(day)}${reserved ? ", в резерве" : ""}`}
              title={reserved ? "Машина в резерве" : undefined}
            >
              {date.getDate()}
              {date.getDate() === 1 && <small>{formatMonthShort(day)}</small>}
            </button>
          );
        })}
      </div>
      {blocked && (
        <p className="reserve-note is-limit" role="status">
          Машина в резерве
        </p>
      )}
      {car.reservations && (
        <p className="cal-legend">
          <span className="swatch" aria-hidden="true" /> в резерве
        </p>
      )}
    </div>
  );
}
