import TaskItem from "./TaskItem";

export default function TaskList({ tasks, saveTasks }) {

  function toggle(id) {
    saveTasks(
      tasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  }

  function remove(id) {
    saveTasks(tasks.filter(t => t.id !== id));
  }

  function edit(id, text) {
    saveTasks(
      tasks.map(t =>
        t.id === id ? { ...t, text } : t
      )
    );
  }

  const active = tasks.filter(t => !t.done).length;
  const completed = tasks.filter(t => t.done).length;
  const total = tasks.length;

  const percent = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  if (tasks.length === 0) {
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: 40,
          opacity: 0.6,
          fontSize: 18
        }}
      >
        Bekleyen görev yok
      </p>
    );
  }

  return (
    <div>

      {/* Sayaçlar */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 18,
          marginBottom: 18,
          fontSize: 15,
          opacity: 0.8
        }}
      >
        <span>Aktif: {active}</span>
        <span>Tamamlanan: {completed}</span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 8,
          width: "100%",
          background: "rgba(255,255,255,0.1)",
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 22
        }}
      >
        <div
          style={{
            height: "100%",
            width: percent + "%",
            background: "linear-gradient(90deg,#4ade80,#22c55e)",
            transition: "0.3s"
          }}
        />
      </div>

      {/* Görevler */}
      {[...tasks]
        .sort((a, b) => a.done - b.done)
        .map(task => (
          <TaskItem
            key={task.id}
            task={task}
            toggle={toggle}
            remove={remove}
            edit={edit}
          />
        ))}

    </div>
  );
}
