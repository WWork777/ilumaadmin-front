import { useState, useEffect, useMemo } from "react";
import styles from "../../styles/Table.module.scss";
import { CommonItem } from "../../types/BaseItem/BaseItem";

interface TableProps {
  category: string;
}

export default function Table({ category }: TableProps) {
  const [list, setList] = useState<CommonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:3001/${category.toLowerCase()}`
        );
        if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
        const data = await response.json();
        setList(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [category]);

  const fields: {
    key: keyof CommonItem;
    label: string;
    format?: (value: any) => string;
  }[] = [
    { key: "image", label: "Изображение" },
    { key: "imagePack", label: "Изображение пачки" },
    {
      key: "description",
      label: "Описание",
      format: (v) => v?.slice(0, 70) + (v?.length > 70 ? "..." : ""),
    },
    { key: "price", label: "Цена" },
    { key: "pricePack", label: "Цена пачки" },
    { key: "sale_price", label: "Цена со скидкой" },
    { key: "nalichie", label: "В наличии", format: (v) => (v ? "Да" : "Нет") },
    { key: "new", label: "Новинка", format: (v) => (v ? "Да" : "Нет") },
    { key: "hit", label: "Хит", format: (v) => (v ? "Да" : "Нет") },
    { key: "exclusive", label: "Эксклюзив", format: (v) => (v ? "Да" : "Нет") },
    { key: "ref", label: "REF" },
    { key: "type", label: "Тип" },
    { key: "color", label: "Цвет" },
    { key: "model", label: "Модель" },
    { key: "country", label: "Страна" },
    { key: "brend", label: "Бренд" },
    { key: "flavor", label: "Вкус" },
    { key: "strength", label: "Крепость" },
    { key: "has_capsule", label: "Капсула", format: (v) => (v ? "Да" : "Нет") },
    { key: "id_category", label: "ID Категории" },
  ];
  const visibleFields = useMemo(() => {
    return fields.filter(({ key }) =>
      list.some((item) => item[key] !== undefined && item[key] !== null)
    );
  }, [list]);

  if (loading)
    return <div className={styles.table__loading}>Загрузка данных...</div>;
  if (error) return <div className={styles.table__error}>Ошибка: {error}</div>;
  if (!list.length)
    return <div className={styles.table__empty}>Данные не найдены</div>;

  return (
    <div className={styles.table}>
      <div className={styles.table__wrapper}>
        <table>
          <thead>
            <tr>
              {visibleFields.map(({ key, label }) => (
                <th key={key}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((item) => (
              <tr key={item.id}>
                {visibleFields.map(({ key, format }) => {
                  const value = item[key];
                  let display;
                  if (
                    [
                      "nalichie",
                      "new",
                      "hit",
                      "exclusive",
                      "has_capsule",
                    ].includes(key)
                  ) {
                    display =
                      value === true ? (
                        <span className="yes">Да</span>
                      ) : value === false ? (
                        <span className="no">Нет</span>
                      ) : (
                        "—"
                      );
                  } else {
                    display = format ? format(value) : value || "—";
                  }

                  return (
                    <td key={key}>
                      <p className={styles.table__cell}>{display}</p>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
