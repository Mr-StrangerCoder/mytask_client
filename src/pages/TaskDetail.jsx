import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const priorityColors = { Low: 'success', Medium: 'warning', High: 'danger' };

const TaskDetail = () => {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await API.get(`/tasks/${id}`);
        setTask(res.data);
      } catch (err) {
        console.error(err);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusToggle = async () => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      const res = await API.put(`/tasks/${id}`, { status: newStatus });
      setTask(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="text-center mt-5">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card shadow">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">📋 Task Detail</h5>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate('/dashboard')}
              >
                ← Back
              </button>
            </div>
            <div className="card-body p-4">
              <h4 className="fw-bold">{task.title}</h4>

              <div className="mb-3">
                <span className={`badge bg-${priorityColors[task.priority]} me-2`}>
                  {task.priority} Priority
                </span>
                <span className={`badge ${task.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                  {task.status}
                </span>
              </div>

              <p className="text-muted">{task.description || 'No description provided'}</p>

              <hr />

              <div className="row">
                <div className="col-md-6 mb-2">
                  <strong>📅 Due Date:</strong>{' '}
                  {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Not set'}
                </div>
                <div className="col-md-6 mb-2">
                  <strong>🏷️ Category:</strong>{' '}
                  {task.category ? task.category.name : 'None'}
                </div>
                <div className="col-md-6 mb-2">
                  <strong>📆 Created:</strong>{' '}
                  {new Date(task.createdAt).toLocaleDateString()}
                </div>
              </div>

              <hr />

              <div className="d-flex gap-2 flex-wrap">
                <button
                  className="btn btn-success"
                  onClick={handleStatusToggle}
                >
                  {task.status === 'Pending' ? '✅ Mark Complete' : '🔄 Mark Pending'}
                </button>
                <button
                  className="btn btn-warning"
                  onClick={() => navigate(`/tasks/edit/${id}`)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;