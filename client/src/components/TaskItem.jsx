import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-white p-3 rounded shadow">
      <div>
        <h3 className={`font-semibold ${task.done ? "line-through text-gray-400" : ""}`}>{task.title}</h3>
        {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
        <span className="text-xs text-gray-500">Priority: {task.priority}</span>
      </div>
      <div className="flex gap-2">
        <button onClick={()=>onToggle(task._id)} className="px-2 py-1 bg-green-500 text-white rounded">
          {task.done ? "Undo" : "Done"}
        </button>
        <button onClick={()=>onDelete(task._id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
      </div>
    </div>
  );
}
