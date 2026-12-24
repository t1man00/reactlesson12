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
  /** Показывать в разделе «Новинки» */
  isNew?: boolean;
  /**
   * Периоды, когда машина в резерве (бронь других клиентов).
   * Дни считаются от сегодня: 0 — сегодня, 3 — четвёртый день. Границы включительно.
   */
  reservations?: Reservation[];
}

/** Период аренды в днях от сегодня, границы включительно */
export interface DateRange {
  start: number;
  end: number;
}

export interface Reservation {
  from: number;
  to: number;
}
