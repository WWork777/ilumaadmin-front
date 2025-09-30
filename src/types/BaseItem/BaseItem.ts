export interface CommonItem {
  // Общие поля для всех трёх таблиц
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  nalichie?: boolean;
  new?: boolean;
  hit?: boolean | null;
  ref?: string;
  type?: string;
  color?: string;

  // Уникальные поля из таблицы Terea
  imagePack?: string | null;
  pricePack?: number | null;
  has_capsule?: boolean;
  flavor?: "Табачный вкус" | "Фруктовый вкус" | "Ментол" | string;
  country?: string;
  brend?: string;
  strength?: "Легкие" | "Средние" | "Крепкие";

  // уникальные поля из таблицы Iqos
  model?: string | null;
  exclusive?: boolean | null;
  sale_price?: number | null;
  id_category?: number;
}
