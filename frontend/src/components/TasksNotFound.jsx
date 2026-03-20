import { Link } from 'react-router';

import { NotebookIcon } from 'lucide-react';

function TasksNotFound() {
  return (
    <div className="not-found">
      <div>
        <NotebookIcon />
      </div>
      <h3>No tasks yet.</h3>
      <p>Ready to organize your day? Create your first task to get started.</p>
      <Link to="/create" className="back-link">
        Create Your First Task
      </Link>
    </div>
  );
}

export default TasksNotFound;
