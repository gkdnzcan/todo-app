import ThemeToggle from "./ThemeToggle";
import { useState } from "react";

export default function Header({ theme, toggleTheme, setSelectedDate }) {
  const [today] = useState(new Date());

  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  const formattedDate = today.toLocaleDateString("tr-TR", options);

  const isToday = (date) => {
    const now = new Date();
    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  };

  const handleGoToToday = () => {
    // Burada üst component'e bugünü gönderiyoruz
    if (setSelectedDate) {
      setSelectedDate(new Date());
    } else {
      alert("Bugüne dön!");
    }
  };

  return (
    <div style={{ marginBottom: 30 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>Görev Listesi</h1>
        <ThemeToggle theme={theme} toggle={toggleTheme} />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <div>
          <div>{formattedDate}</div>
          {isToday(today) && <div style={{ color: "green", fontWeight: 600 }}>Bugün</div>}
        </div>

        <button
          onClick={handleGoToToday}
          style={{
            padding: "6px 12px",
            backgroundColor: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Bugüne Dön
        </button>
      </div>
    </div>
  );
}
