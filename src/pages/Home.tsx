import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';

const Home = () => {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)' }}>My Tasks</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your daily goals easily.</p>
      </div>
      <AddTodoForm />
      <TodoList />
    </div>
  );
};

export default Home;
