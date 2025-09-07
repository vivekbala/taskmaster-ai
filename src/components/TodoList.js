import React from 'react';

const TodoList = ({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) => {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-state">No todos yet. Add one above! 📝</p>
      ) : (
        todos.map(todo => (
          <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggleTodo(todo.id)}
              className="todo-checkbox"
            />
            <span className="todo-text">{todo.text}</span>
            <div className="todo-actions">
              <button 
                onClick={() => onDeleteTodo(todo.id)}
                className="delete-btn"
                title="Delete todo"
              >
                🗑️
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoList;
