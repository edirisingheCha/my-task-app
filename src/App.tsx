import React from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import type { RootState } from './store';

const App: React.FC = () => {
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  
  console.log('App rendering, tasks:', tasks);

  return (
    <div className="app">
      <h1>Task Scheduler</h1>
      <TaskForm />
      <TaskList tasks={tasks} />
    </div>
  );
};

export default App;