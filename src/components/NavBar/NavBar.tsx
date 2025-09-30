import styles from "../../styles/NavBar.module.scss";

interface NavBarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const NavBar = ({ activeItem, setActiveItem }: NavBarProps) => {
  const tables = [{ name: "Terea" }, { name: "Iqos" }, { name: "Device" }];

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbar__container}>
        <div className={styles.navbar__header}>
          <h2 className={styles.navbar__title}>ILUMA Admin</h2>
        </div>

        <div className={styles.navbar__items}>
          {tables.map((table) => (
            <div
              key={table.name}
              className={`${styles.navbar__item} ${
                activeItem === table.name ? styles.active : ""
              }`}
              onClick={() => setActiveItem(table.name)}
            >
              <span>{table.name}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
