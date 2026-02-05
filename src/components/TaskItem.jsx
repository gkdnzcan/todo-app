import { useState } from "react";
import { Trash2 } from "lucide-react";

export default function TaskItem({ task, toggle, remove, edit }) {

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.text);

  function save() {
    if (value.trim()) {
      edit(task.id, value);
    }
    setEditing(false);
  }

  return (
    <div
      className="task-enter"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 18px",
        borderRadius: 16,
        marginBottom: 14,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "all 0.25s ease",
        opacity: task.done ? 0.55 : 1
      }}
    >
      {/* Sol taraf */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          flex: 1
        }}
      >

        {/* Yuvarlak checkbox */}
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggle(task.id)}
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            cursor: "pointer"
          }}
        />

        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => e.key === "Enter" && save()}
            autoFocus
            style={{
              background: "transparent",
              border: "none",
              borderBottom: "1px solid rgba(255,255,255,0.3)",
              color: "inherit",
              outline: "none",
              fontSize: 18,
              width: "100%"
            }}
          />
        ) : (
          <span
            onDoubleClick={() => setEditing(true)}
            style={{
              fontSize: 18,
              cursor: "pointer",
              textDecoration: task.done ? "line-through" : "none",
              transition: "0.2s"
            }}
          >
            {task.text}
          </span>
        )}

      </div>

      {/* Çöp kutusu */}
      <button
        onClick={() => remove(task.id)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "inherit",
          opacity: 0.6,
          transition: "0.2s"
        }}
        onMouseOver={e => e.currentTarget.style.opacity = 1}
        onMouseOut={e => e.currentTarget.style.opacity = 0.6}
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}
