import React, { Component } from 'react';
import './TaskList.css'; 

class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: 'Вивчити React' },
      { id: 2, text: 'Зробити додаток зі списком завдань' },
      { id: 3, text: 'Написати документацію' },
    ],
    newTaskText: '',
  };

  handleInputChange = (e) => {
    this.setState({ newTaskText: e.target.value });
  };

  handleAddTask = (e) => {
    e.preventDefault();
    if (this.state.newTaskText.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: this.state.newTaskText.trim(),
    };

    this.setState((prevState) => ({
      tasks: [...prevState.tasks, newTask],
      newTaskText: '',
    }));
  };

  handleDeleteTask = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((task) => task.id !== id),
    }));
  };

  render() {
    const { tasks, newTaskText } = this.state;

    return (
      <div className="task-list">
        <form onSubmit={this.handleAddTask} className="add-task-form">
          <input
            type="text"
            value={newTaskText}
            onChange={this.handleInputChange}
            placeholder="Введіть нове завдання"
            className="task-input"
          />
          <button type="submit" className="add-button">
            Додати
          </button>
        </form>

        <ul className="tasks">
          {tasks.length === 0 ? (
            <li className="empty-message">Список завдань порожній</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="task-item">
                <span>{task.text}</span>
                <button
                  onClick={() => this.handleDeleteTask(task.id)}
                  className="delete-button"
                >
                  Видалити
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    );
  }
}

export default TaskList;