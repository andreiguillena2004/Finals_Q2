import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import { TodoProvider } from './context/TodoContext';
import './App.css';

function App() {
  return (
    <TodoProvider>
      <Navbar />
      <main style={{ padding: '2rem 0' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </TodoProvider>
  );
}

export default App;
