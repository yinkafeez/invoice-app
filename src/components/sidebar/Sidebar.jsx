import styles from "./Sidebar.module.css";
import { useTheme } from "../../context/ThemeContext";
import { IoMoon, IoSunny } from "react-icons/io5";
import logo from "../../assets/logo.png";

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="logo" className={styles.logo} />
        <div className={styles.logoBottom}></div>
      </div>

      <div className={styles.bottomActions}>
        <button className={styles.themeToggle} onClick={toggleTheme}>
          {theme === "light" ? <IoMoon /> : <IoSunny color="#888EB0" />}
        </button>
        <div className={styles.divider}></div>
        <div className={styles.avatarContainer}>
          <img src="https://i.pravatar.cc/300?img=11" alt="avatar" />
        </div>
      </div>
    </aside>
  );
}
