import { type Task } from '../types';
import TaskItem from '../components/TaskItem';

interface FavoritesPageProps {
  tasks: Task[];
  deleteTask: (id: number) => void;
  toggleCompleted: (id: number) => void;
  toggleFavorito: (id: number) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ tasks, deleteTask, toggleCompleted, toggleFavorito }) => {
  const tarefasFavoritas = tasks.filter(task => task.favorito);

  return (
    <div className="page-container">
      <h1>Tarefas Favoritas</h1>
      <div className="task-list-container">
        <h3>Favoritas ({tarefasFavoritas.length})</h3>
        <ul className="task-list">
          {tarefasFavoritas.map(task =>
            <TaskItem key={task.id} task={task} deleteTask={deleteTask} toggleCompleted={toggleCompleted} toggleFavorito={toggleFavorito} />
          )}
        </ul>
      </div>
    </div>
  );
};
export default FavoritesPage;