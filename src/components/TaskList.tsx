import React from 'react';
import type { Task } from '../types/task';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  return (
    <ul className="task-list">
      {tasks.length === 0 ? (
        <li className="empty-state">
          <div className="empty-state-icon">✨</div>
          <div className="empty-state-text">Welcome to Task Scheduler!</div>
          <div className="empty-state-subtext">Create your first task above to start organizing your day</div>
        </li>
      ) : (
        [...tasks]
          .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
          .map(task => (
            <TaskItem key={task.id} task={task} />
          ))
      )}
    </ul>
  );
};

export default TaskList;