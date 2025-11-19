import { useState } from "react";
import PlusIcon from "@/svg/Plus";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

export default function Column({
  status,
  title,
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openModal = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      onUpdateTask(editingTask._id, taskData);
    } else {
      onAddTask(taskData);
    }
    closeModal();
  };

  const getCountBadgeColor = () => {
    switch (status) {
      case "todo":
        return "bg-[#9FE358] text-black";
      case "inProgress":
        return "bg-[#FFF05A] text-black";
      case "done":
        return "bg-[#FC8926] text-black";
      default:
        return "bg-gray-300 text-black";
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg p-4 min-h-[500px] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-black flex items-center gap-2">
            {title}
            <span
              className={`text-xs px-2 py-1 rounded-full ${getCountBadgeColor()}`}
            >
              {tasks.length}
            </span>
          </h2>
          <button
            onClick={() => openModal()}
            className="p-1 hover:bg-green-100 rounded transition-colors"
            title="Add task"
          >
            <PlusIcon />
          </button>
        </div>

        <div className="space-y-3 flex-1">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={() => openModal(task)}
              onDelete={() => onDeleteTask(task._id)}
            />
          ))}
        </div>
      </div>

      {isModalOpen && (
        <TaskModal
          task={editingTask}
          defaultStatus={status}
          onSave={handleSaveTask}
          onClose={closeModal}
        />
      )}
    </>
  );
}
