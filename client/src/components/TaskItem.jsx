import React from 'react';

const TaskItem = ({ task, onDelete, onEdit }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow flex justify-between items-center border-l-4 border-blue-500 mb-3">
      <div>
        <h3 className={`font-bold text-lg ${task.status === 'Completed' ? 'line-through text-gray-400' : ''}`}>
          {task.title}
        </h3>
        <p className="text-gray-600">{task.description}</p>
        <span className={`text-xs font-semibold px-2 py-1 rounded ${task.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {task.status}
        </span>
      </div>
      <div className="flex gap-2">
        <button 
          onClick={() => onEdit(task)}
          className="text-blue-500 hover:text-blue-700 font-medium"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(task._id)}
          className="text-red-500 hover:text-red-700 font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;