import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ theme, toggle }) {
  return (
    <button
      onClick={toggle}
      style={{
        background: "none",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: "50%",
        padding: 8,
        cursor: "pointer",
        color: "inherit"
      }}
    >
      {theme === "dark" ? <Sun size={20}/> : <Moon size={20}/>}
    </button>
  );
}
