import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleComplete } from '../store/taskSlice';
import type { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <li style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
      <div className="task-content">
        <div className="task-title">{task.title}</div>
        <div className="task-description">{task.description || 'No description'}</div>
        <div className="task-due-date">
          Due: {task.dueDate ? new Date(task.dueDate).toLocaleString() : 'No due date'}
        </div>
      </div>
            <div className="task-actions">
        <button 
          onClick={() => dispatch(toggleComplete(task.id))}
          className={`complete-btn ${task.completed ? 'completed' : ''}`}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button 
          onClick={() => dispatch(deleteTask(task.id))}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;