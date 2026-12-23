export type TableKind = "dining" | "desk" | "round" | "corner" | "folding";

export interface Product {
  id: number;
  name: string;
  kind: TableKind;
  color: string;
  description: string;
  size: string;
  material: string;
  price: number;
  oldPrice?: number;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Обеденный стол «Осло»",
    kind: "dining",
    color: "#b98a5a",
    description: "Просторный стол на шесть персон из массива дуба с матовым покрытием.",
    size: "160 × 90 × 75 см",
    material: "Массив дуба",
    price: 229900,
    badge: "Хит",
  },
  {
    id: 2,
    name: "Письменный стол «Норд»",
    kind: "desk",
    color: "#e2d8c7",
    description: "Лаконичный стол для работы и учёбы с ящиком и кабель-каналом.",
    size: "120 × 60 × 75 см",
    material: "МДФ, шпон ясеня",
    price: 119900,
  },
  {
    id: 3,
    name: "Журнальный стол «Луна»",
    kind: "round",
    color: "#cfd3d6",
    description: "Круглый столик с мраморной столешницей на металлической ножке.",
    size: "Ø 80 × 42 см",
    material: "Мрамор, сталь",
    price: 84900,
    oldPrice: 104900,
    badge: "−19%",
  },
  {
    id: 4,
    name: "Компьютерный стол «Пиксель»",
    kind: "corner",
    color: "#4a5560",
    description: "Угловой стол с подставкой под монитор и полкой для системного блока.",
    size: "140 × 140 × 75 см",
    material: "ЛДСП, металл",
    price: 139900,
    badge: "Новинка",
  },
  {
    id: 5,
    name: "Складной стол «Пикник»",
    kind: "folding",
    color: "#7aa874",
    description: "Лёгкий складной стол для дачи и пикника, помещается в багажник.",
    size: "90 × 60 × 70 см",
    material: "Алюминий, влагостойкий пластик",
    price: 39900,
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-KZ").format(value) + " ₸";
