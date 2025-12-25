import React from 'react';
import TaskList from './TaskList';
import './App.css'; 

function App() {
  return (
    <div className="App">
      <h1>Список завдань</h1>
      <TaskList />
    </div>
  );
}

export default App;