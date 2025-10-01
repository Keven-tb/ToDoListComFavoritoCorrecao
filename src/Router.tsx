// src/Router.tsx

import { useState, useEffect } from 'react'; // Importe o useEffect
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { type Task } from './types';
import Navbar from './components/Navbar';
import AllTasksPage from './pages/AllTaskPage';
import FavoritesPage from './pages/FavoritesPage';

const Router = () => {
  // 1. O ESTADO INICIAL AGORA CARREGA OS DADOS DO LOCALSTORAGE
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    // Se houver tarefas salvas, carrega. Se não, começa com um array vazio.
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 2. O USEEFFECT PARA SALVAR AS TAREFAS
  // Este hook será executado sempre que a lista 'tasks' for alterada.
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]); // O array de dependências garante que o efeito só rode quando 'tasks' mudar

  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now(), text, completed: false, favorito: false,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleCompleted = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const toggleFavorito = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, favorito: !t.favorito } : t));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <AllTasksPage
                tasks={tasks}
                addTask={addTask}
                deleteTask={deleteTask}
                toggleCompleted={toggleCompleted}
                toggleFavorito={toggleFavorito}
              />
            }
          />
          <Route
            path="/favoritos"
            element={
              <FavoritesPage
                tasks={tasks}
                deleteTask={deleteTask}
                toggleCompleted={toggleCompleted}
                toggleFavorito={toggleFavorito}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default Router;