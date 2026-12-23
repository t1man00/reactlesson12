const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

const TODAY = startOfToday();

/** Дата через `offset` дней от сегодня (0 — сегодня) */
export const dateAt = (offset: number) => {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + offset);
  return d;
};

const dayMonth = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" });
const monthShort = new Intl.DateTimeFormat("ru-RU", { month: "short" });
const monthLong = new Intl.DateTimeFormat("ru-RU", { month: "long" });
const fullDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", weekday: "long" });

const clean = (s: string) => s.replace(".", "");

export const formatShort = (offset: number) => clean(dayMonth.format(dateAt(offset)));
export const formatMonthShort = (offset: number) => clean(monthShort.format(dateAt(offset)));
export const formatFull = (offset: number) => fullDate.format(dateAt(offset));

/** «23 дек» или «23 дек – 25 дек» */
export const formatRange = (start: number, end: number) =>
  start === end ? formatShort(start) : `${formatShort(start)} – ${formatShort(end)}`;

/** «декабрь» или «декабрь – январь» для заголовка календаря */
export const formatMonths = (firstOffset: number, lastOffset: number) => {
  const a = monthLong.format(dateAt(firstOffset));
  const b = monthLong.format(dateAt(lastOffset));
  return a === b ? a : `${a} – ${b}`;
};

/** Сколько пустых клеток слева в первой строке (неделя с понедельника) */
export const leadingBlanks = () => (TODAY.getDay() + 6) % 7;
