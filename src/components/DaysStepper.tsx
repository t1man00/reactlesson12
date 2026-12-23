import { MAX_DAYS, formatDays } from "../data/cars";

interface Props {
  value: number;
  onChange: (days: number) => void;
}

/** Выбор количества суток аренды: − 3 суток + */
export default function DaysStepper({ value, onChange }: Props) {
  return (
    <div className="stepper" role="group" aria-label="Срок аренды">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Уменьшить срок аренды"
      >
        −
      </button>
      <output aria-live="polite">{formatDays(value)}</output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_DAYS}
        aria-label="Увеличить срок аренды"
      >
        +
      </button>
    </div>
  );
}
