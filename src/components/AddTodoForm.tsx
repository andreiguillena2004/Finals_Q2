import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';

const AddTodoForm = () => {
  const [title, setTitle] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      addTodo(title);
      setTitle('');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="todo-input"
        placeholder="Add a new task..." 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <button type="submit" className="btn btn-primary">Add</button>
    </form>
  );
};

export default AddTodoForm;
