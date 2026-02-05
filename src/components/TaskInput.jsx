import { useState } from "react";

export default function TaskInput({ tasks, saveTasks }) {

  const [text, setText] = useState("");

  function addTask(e){
    if(e.key === "Enter" && text.trim()){
      saveTasks([...tasks, {id:Date.now(), text, done:false}]);
      setText("");
    }
  }

  return (
    <input
      placeholder="Bugün için yeni görev ekle..."
      value={text}
      onChange={e=>setText(e.target.value)}
      onKeyDown={addTask}
      style={{
        width:"100%",
        fontSize:24,
        border:"none",
        borderBottom:"1px solid gray",
        background:"transparent",
        color:"inherit",
        outline:"none",
        padding:"10px 0"
      }}
    />
  )
}
