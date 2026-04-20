import { useState, useEffect } from 'react';
import { type Todo } from '../types/todo';

interface EditTodoModalProps {
  isOpen: boolean;
  todo: Todo | null;
  onClose: () => void;
  onSave: (id: number, updatedTodo: Todo) => void;
}

const EditTodoModal = ({ isOpen, todo, onClose, onSave }: EditTodoModalProps) => {
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
    }
  }, [todo]);

  if (!isOpen || !todo) return null;

  const handleSave = () => {
    if (title.trim()) {
      onSave(todo.id, { ...todo, title });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
        <h3>Edit Todo</h3>
        <input 
          type="text" 
          className="todo-input"
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          autoFocus
        />
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={handleSave}>Save</button>
          <button className="btn btn-danger" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default EditTodoModal;
