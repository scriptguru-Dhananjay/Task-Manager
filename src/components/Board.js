import Column from './Column';

export default function Board({ tasks, onAddTask, onUpdateTask, onDeleteTask }) {
  const getStatusTasks = (status) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Column 
            status="todo" 
            title="To Do" 
            tasks={getStatusTasks('todo')}
            onAddTask={onAddTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
          <Column 
            status="inProgress" 
            title="In Progress" 
            tasks={getStatusTasks('inProgress')}
            onAddTask={onAddTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
          <Column 
            status="done" 
            title="Done" 
            tasks={getStatusTasks('done')}
            onAddTask={onAddTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        </div>
      </div>
    </div>
  );
}