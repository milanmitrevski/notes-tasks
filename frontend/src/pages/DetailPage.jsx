import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import { ArrowLeftIcon, Trash2Icon } from 'lucide-react';
 
function DetailPage() {
  const [task, setTask] = useState([]);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    async function fetchTask() {
      try {
        const response = await fetch(`http://localhost:5001/api/tasks/${id}`);
        const data = await response.json();
        setTask(data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchTask();
  }, [id]);

  async function handleDelete() {
    try {
      await fetch(`http://localhost:5001/api/tasks/${id}`, {
        method: 'DELETE',
      });
      navigate('/');
    } catch (error) {
      console.log(error);
    }
  }

  async function handleSave() {
    if (!task.title.trim() || !task.content.trim()) {
      return;
    }

    setSaving(true);
    try {
      await fetch(`http://localhost:5001/api/tasks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(task),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      navigate('/');
    } catch (error) {
      console.log(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="detail-page">
      <div className="detail-btns">
        <Link to={'/'} className="back-link">
          <ArrowLeftIcon />
          Back to tasks
        </Link>
        <button onClick={handleDelete}>
          <Trash2Icon className="detail-icon" /> Delete task
        </button>
      </div>

      <div className="detail-form">
        <form>
          <div className="detail-title">
            <label>Title</label>
            <input
              type="text"
              placeholder="Task title"
              required
              value={task.title}
              onChange={e => setTask({ ...task, title: e.target.value })}
            />
          </div>
          <div className="detail-textarea">
            <label>Content</label>
            <textarea
              placeholder="Write your task here..."
              required
              value={task.content}
              onChange={e => setTask({ ...task, content: e.target.value })}
            ></textarea>
          </div>
          <div className="create-btn">
            <button type="submit" disabled={saving} onClick={handleSave}>
              {saving ? 'saving..' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DetailPage;
