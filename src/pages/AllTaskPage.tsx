import { type Task } from '../types';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

interface AllTasksPageProps {
  tasks: Task[];
  addTask: (text: string) => void;
  deleteTask: (id: number) => void;
  toggleCompleted: (id: number) => void;
  toggleFavorito: (id: number) => void;
}

const AllTasksPage: React.FC<AllTasksPageProps> = ({ tasks, addTask, deleteTask, toggleCompleted, toggleFavorito }) => {
  return (
    <div className="page-container">
      <h1>Lista de Tarefas</h1>
      <TaskForm addTask={addTask} />
      <div className="task-list-container">
        <h3>Todas as Tarefas ({tasks.length})</h3>
        <ul className="task-list">
          {tasks.map(task => 
            <TaskItem key={task.id} task={task} deleteTask={deleteTask} toggleCompleted={toggleCompleted} toggleFavorito={toggleFavorito} />
          )}
        </ul>
      </div>
    </div>
  );
};
export default AllTasksPage;