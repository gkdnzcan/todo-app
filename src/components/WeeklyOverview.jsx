export default function WeeklyOverview({ allTasks }) {

  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 3 + i);
    return d;
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 30,
        gap: 10
      }}
    >
      {days.map(d => {

        const key = d.toDateString();
        const list = allTasks[key] || [];

        const done = list.filter(t => t.done).length;

        return (
          <div
            key={key}
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 14,
              background: "rgba(255,255,255,0.04)",
              textAlign: "center",
              fontSize: 13
            }}
          >
            <div style={{ opacity: 0.6 }}>
              {d.toLocaleDateString("tr-TR",{ weekday:"short" })}
            </div>

            <strong>
              {done}/{list.length}
            </strong>
          </div>
        );
      })}
    </div>
  );
}
