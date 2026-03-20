import { useState } from 'react';

import { ArrowLeftIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router';

function CreatePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    try {
      await fetch('http://localhost:5001/api/tasks', {
        method: 'POST',
        body: JSON.stringify({ title, content }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      navigate('/');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="create">
      <div>
        <Link to={'/'} className="back-link">
          <ArrowLeftIcon />
          Back to tasks
        </Link>
      </div>
      <div className="create-new">
        <h2>Create new task</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-title">
            <label>Title</label>
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-textarea">
            <label>Content</label>
            <textarea
              placeholder="Write your task here..."
              value={content}
              onChange={e => setContent(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="create-btn">
            <button type="submit" disabled={loading}>
              {loading ? 'loading..' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePage;
