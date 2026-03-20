import { useState, useEffect } from 'react';

import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TasksNotFound from '../components/TasksNotFound';

function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:5001/api/tasks');
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  return (
    <div className="home-page">
      <Navbar />

      {loading && <p className="loading">Loading tasks...</p>}

      {tasks.length === 0 && <TasksNotFound />}

      {tasks.length > 0 && (
        <div className="task-cards">
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} setTasks={setTasks} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
