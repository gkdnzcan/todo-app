import { useState } from "react";
import WeeklyOverview from "./components/WeeklyOverview";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import DateNavigator from "./components/DateNavigator";
import Header from "./components/Header";

import useTheme from "./hooks/useTheme";

import "./styles/global.css";

export default function App() {

  const { theme, toggleTheme } = useTheme();

  const [date, setDate] = useState(new Date());

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || {}
  );

  const key = date.toDateString();
  const todayTasks = tasks[key] || [];

  function save(newTasks) {

    const updated = {
      ...tasks,
      [key]: newTasks
    };

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  }

  return (
    <div className="container">

      <Header theme={theme} toggleTheme={toggleTheme} setSelectedDate={setDate} />

      <DateNavigator date={date} setDate={setDate} />

      <WeeklyOverview allTasks={tasks} />

      <TaskInput tasks={todayTasks} saveTasks={save} />

      <TaskList tasks={todayTasks} saveTasks={save} />

    </div>
  );
}
