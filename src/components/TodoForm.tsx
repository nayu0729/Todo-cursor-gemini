import { useState } from "react";
import styles from "./TodoForm.module.css";

interface TodoFormProps {
  addTodo: (text: string) => void;
}

export const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        className={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
      />
      <button type="submit" className={styles.button}>
        Add Task
      </button>
    </form>
  );
};
