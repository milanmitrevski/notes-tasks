import { Link } from 'react-router';

import { PenSquareIcon, Trash2Icon } from 'lucide-react';

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function TaskCard({ task, setTasks }) {
  async function handleDelete(e, id) {
    e.preventDefault();

    try {
      await fetch(`http://localhost:5001/api/tasks/${id}`, {
        method: 'DELETE',
      });
      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Link to={`/task/${task._id}`} className="task-link">
      <div className="task-card">
        <h3>{task.title}</h3>
        <p>{task.content}</p>
        <div className="date-icons">
          <span>{formatDate(new Date(task.createdAt))}</span>
          <div className="icons">
            <PenSquareIcon />
            <Trash2Icon onClick={e => handleDelete(e, task._id)} />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default TaskCard;
