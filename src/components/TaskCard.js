import CalenderIcon from "@/svg/Calender";
import DeleteIcon from "@/svg/Delete";
import UserIcon from "@/svg/User";
import EditIcon from "@/svg/Edit";


export default function TaskCard({ task, onEdit, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
          return "bg-gradient-to-r from-[#FE5E3B]  to-[#FC8926] text-white font-semibold border-red-100";
      case "Medium":
        return "bg-gradient-to-r from-[#F6C413] to-[#FFF05A] text-white font-semibold border-yellow-100";
      case "Low":
        return "bg-gradient-to-r from-[#69A928]  to-[#9FE358] text-white font-semibold border-green-100 ";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex items-start justify-between mb-2">
        <h3 className=" text-lg font-bold text-black flex-1">{task.title}</h3>
        <div className="flex gap-1 ml-2">
          <button
            onClick={onEdit}
            className="p-1 hover:bg-green-100 rounded transition-colors"
            title="Edit task"
          >
            <EditIcon />
          </button>
          <button
            onClick={onDelete}
            className="p-1 hover:bg-red-100 rounded transition-colors"
            title="Delete task"
          >
            <DeleteIcon />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-black mb-3">{task.description}</p>
      )}

      <div className="flex justify-between items-center">
        <div className="flex flex-wrap gap-2 items-center">
          <span
            className={`text-xs px-2 py-1 rounded border ${getPriorityColor(
              task.priority
            )}`}
          >
            {task.priority}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {task.assignedTo && (
            <span className="text-xs text-gray-600 flex items-center gap-1">
              <UserIcon />
              {task.assignedTo}
            </span>
          )}
          {task.dueDate && (
            <span className="text-xs text-gray-600 flex items-center gap-1">
              <CalenderIcon/>
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}



