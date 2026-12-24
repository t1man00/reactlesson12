export const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-KZ").format(value) + " ₸";

/** Склонение: 1 сутки, 2 суток, 5 суток */
export const formatDays = (n: number) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} сутки`;
  return `${n} суток`;
};
