import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';
import EditTodoModal from './EditTodoModal';
import { type Todo } from '../types/todo';

const TodoList = () => {
  const { todos, isLoading, error, updateTodo } = useTodos();
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  if (isLoading) return <p style={{ textAlign: 'center' }}>Loading tasks...</p>;
  if (error) return <p style={{ color: 'var(--danger)', textAlign: 'center' }}>Error: {error}</p>;
  if (todos.length === 0) return <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No tasks found. Add one above!</p>;

  const handleSaveEdit = (id: number, updatedTodo: Todo) => {
    updateTodo(id, updatedTodo);
  };

  return (
    <>
      <div className="todo-list">
        {/* DO NOT use index as key. Use the actual id */}
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onEdit={setEditingTodo} />
        ))}
      </div>

      <EditTodoModal 
        isOpen={!!editingTodo} 
        todo={editingTodo} 
        onClose={() => setEditingTodo(null)} 
        onSave={handleSaveEdit} 
      />
    </>
  );
};

export default TodoList;
