import { useNavigate } from 'react-router-dom';

const priorityColors = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger'
};

const TaskCard = ({ task, onDelete, onStatusToggle }) => {
  const navigate = useNavigate();

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h6 className="mb-0 fw-bold">{task.title}</h6>
        <span className={`badge bg-${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      <div className="card-body">
        <p className="card-text text-muted small">
          {task.description ? task.description.substring(0, 80) + '...' : 'No description'}
        </p>
        <div className="mb-2">
          {task.dueDate && (
            <span className="badge bg-secondary me-2">
              📅 {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
          {task.category && (
            <span className="badge bg-info text-dark">
              🏷️ {task.category.name}
            </span>
          )}
        </div>
        <div className="mb-2">
          <span className={`badge ${task.status === 'Completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
            {task.status}
          </span>
        </div>
      </div>
      <div className="card-footer d-flex gap-2 flex-wrap">
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={() => navigate(`/tasks/${task._id}`)}
        >
          View
        </button>
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => navigate(`/tasks/edit/${task._id}`)}
        >
          Edit
        </button>
        <button
          className="btn btn-sm btn-outline-success"
          onClick={() => onStatusToggle(task._id, task.status)}
        >
          {task.status === 'Pending' ? '✅ Complete' : '🔄 Pending'}
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;