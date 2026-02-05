import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DateNavigator({ date, setDate }) {

  function changeDay(amount) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + amount);
    setDate(newDate);
  }

  const isToday = new Date().toDateString() === date.toDateString();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        marginBottom: 40
      }}
    >
      {/* Sol ok */}
      <button style={navBtn} onClick={() => changeDay(-1)}>
        <ChevronLeft size={22} />
      </button>

      {/* Tarih */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 600 }}>
          {date.toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </div>

        <div style={{ fontSize: 16, opacity: 0.7 }}>
          {date.toLocaleDateString("tr-TR", { weekday: "long" })}
          {isToday && " • Bugün"}
        </div>
      </div>

      {/* Sağ ok */}
      <button style={navBtn} onClick={() => changeDay(1)}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
}

const navBtn = {
  background: "none",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: "50%",
  padding: 8,
  cursor: "pointer",
  color: "inherit",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};
