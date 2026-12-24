import { formatPrice } from "../lib/format";
import ThemeToggle from "./ThemeToggle";

interface Props {
  /** Сколько машин забронировано */
  count: number;
  /** Общая сумма броней, ₸ */
  total: number;
}

export default function Header({ count, total }: Props) {
  return (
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
  );
}
