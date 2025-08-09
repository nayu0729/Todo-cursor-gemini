import type { Dispatch, SetStateAction } from "react";
import styles from "./Footer.module.css";

interface FooterProps {
  remainingTodos: number;
  filter: "all" | "active" | "completed";
  setFilter: Dispatch<SetStateAction<"all" | "active" | "completed">>;
}

export const Footer = ({ remainingTodos, filter, setFilter }: FooterProps) => {
  return (
    <footer className={styles.footer}>
      <span className={styles.remaining}>
        {remainingTodos} item{remainingTodos !== 1 ? "s" : ""} left
      </span>
      <div className={styles.filters}>
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? styles.active : ""}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={filter === "active" ? styles.active : ""}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={filter === "completed" ? styles.active : ""}
        >
          Completed
        </button>
      </div>
    </footer>
  );
};
