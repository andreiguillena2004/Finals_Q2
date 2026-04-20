import { type Todo } from '../types/todo';
import { useTodos } from '../hooks/useTodos';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

const TodoItem = ({ todo, onEdit }: TodoItemProps) => {
  const { updateTodo, deleteTodo } = useTodos();

  const toggleComplete = () => {
    updateTodo(todo.id, { ...todo, completed: !todo.completed });
  };

  return (
    <div className="todo-item glass">
      <div className="todo-content">
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={toggleComplete} 
          style={{ width: '20px', height: '20px', cursor: 'pointer' }}
        />
        <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </span>
      </div>
      <div className="todo-actions">
        <button className="btn btn-primary" onClick={() => onEdit(todo)}>Edit</button>
        <button className="btn btn-danger" onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
};

export default TodoItem;
